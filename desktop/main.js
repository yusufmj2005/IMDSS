/**
 * Equipment Failure Tracker — Electron Main Process
 *
 * This wraps the React frontend + FastAPI backend into a desktop app.
 * - Spawns the FastAPI server as a child process
 * - Loads the React build (frontend/dist) in a BrowserWindow
 * - Gracefully shuts down the backend on exit
 */

const { app, BrowserWindow, shell, dialog } = require('electron');
const path = require('path');
const { spawn } = require('child_process');
const http = require('http');

let mainWindow;
let backendProcess;

const BACKEND_PORT = 8000;
const BACKEND_URL = `http://127.0.0.1:${BACKEND_PORT}`;
const IS_DEV = process.env.NODE_ENV === 'development';

// ── Paths ───────────────────────────────────────────────
function getBackendPath() {
  if (IS_DEV) {
    return path.join(__dirname, '..', 'backend');
  }
  // In production, the backend exe is bundled inside resources/backend
  return path.join(process.resourcesPath, 'backend');
}

function getFrontendPath() {
  if (IS_DEV) {
    return path.join(__dirname, '..', 'frontend', 'dist');
  }
  return path.join(process.resourcesPath, 'frontend');
}

// ── Start the Backend ───────────────────────────
function startBackend() {
  return new Promise((resolve, reject) => {
    const backendDir = getBackendPath();

    console.log(`🚀 Starting backend from: ${backendDir}`);

    if (IS_DEV) {
      const pythonCmd = process.platform === 'win32' ? 'python' : 'python3';
      backendProcess = spawn(
        pythonCmd,
        ['-m', 'uvicorn', 'app.main:app', '--host', '127.0.0.1', '--port', String(BACKEND_PORT)],
        {
          cwd: backendDir,
          env: { ...process.env, PYTHONUNBUFFERED: '1' },
          stdio: ['pipe', 'pipe', 'pipe'],
          windowsHide: true,
        }
      );
    } else {
      // In production, run the pre-compiled backend.exe
      const backendExe = path.join(backendDir, process.platform === 'win32' ? 'backend.exe' : 'backend');
      console.log(`🚀 Spawning production executable: ${backendExe}`);
      backendProcess = spawn(
        backendExe,
        [],
        {
          cwd: backendDir,
          env: { ...process.env, PYTHONUNBUFFERED: '1' },
          stdio: ['pipe', 'pipe', 'pipe'],
          windowsHide: true,
        }
      );
    }

    backendProcess.stdout.on('data', (data) => {
      const msg = data.toString();
      console.log(`[Backend] ${msg}`);
      if (msg.includes('Application startup complete') || msg.includes('Uvicorn running')) {
        resolve();
      }
    });

    backendProcess.stderr.on('data', (data) => {
      const msg = data.toString();
      console.error(`[Backend Error] ${msg}`);
      // Uvicorn logs to stderr by default
      if (msg.includes('Application startup complete') || msg.includes('Uvicorn running')) {
        resolve();
      }
    });

    backendProcess.on('error', (err) => {
      console.error('❌ Failed to start backend:', err.message);
      reject(err);
    });

    backendProcess.on('exit', (code) => {
      console.log(`Backend process exited with code ${code}`);
      backendProcess = null;
    });

    // Timeout — if backend doesn't start in 15 seconds, resolve anyway
    setTimeout(() => resolve(), 15000);
  });
}

// ── Wait for backend to be ready ────────────────────────
function waitForBackend(maxRetries = 30) {
  return new Promise((resolve, reject) => {
    let retries = 0;

    const check = () => {
      http.get(`${BACKEND_URL}/api/health`, (res) => {
        if (res.statusCode === 200) {
          console.log('✅ Backend is ready!');
          resolve();
        } else {
          retry();
        }
      }).on('error', () => {
        retry();
      });
    };

    const retry = () => {
      retries++;
      if (retries >= maxRetries) {
        reject(new Error('Backend failed to start'));
      } else {
        setTimeout(check, 500);
      }
    };

    check();
  });
}

// ── Stop the backend ────────────────────────────────────
function stopBackend() {
  if (backendProcess) {
    console.log('🛑 Stopping backend...');
    if (process.platform === 'win32') {
      // On Windows, kill the process tree
      spawn('taskkill', ['/pid', String(backendProcess.pid), '/f', '/t'], {
        windowsHide: true,
      });
    } else {
      backendProcess.kill('SIGTERM');
    }
    backendProcess = null;
  }
}

// ── Create the main window ──────────────────────────────
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 900,
    minHeight: 600,
    title: 'Equipment Failure Tracker',
    icon: path.join(__dirname, '..', 'assets', 'icon.png'),
    backgroundColor: '#0a0a0f',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
    // Frameless modern look (optional — remove if you want native title bar)
    // frame: false,
    // titleBarStyle: 'hiddenInset',
    show: false, // Don't show until ready
  });

  if (IS_DEV) {
    // In development, load the Vite dev server
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  } else {
    // In production, load the built React app
    const frontendPath = getFrontendPath();
    mainWindow.loadFile(path.join(frontendPath, 'index.html'));
  }

  // Show window when ready to avoid white flash
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    mainWindow.focus();
  });

  // Open external links in the default browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// ── App lifecycle ───────────────────────────────────────
app.whenReady().then(async () => {
  try {
    // Start the Python backend
    await startBackend();

    // Wait for it to be reachable
    await waitForBackend();

    // Create the window
    createWindow();
  } catch (err) {
    console.error('Failed to initialize:', err);
    dialog.showErrorBox(
      'Startup Error',
      `Failed to start the application backend.\n\nMake sure Python 3.10+ is installed and the required packages are available.\n\nError: ${err.message}`
    );
    app.quit();
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  stopBackend();
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  stopBackend();
});

// Make sure backend is cleaned up on crash
process.on('exit', () => stopBackend());
process.on('SIGINT', () => { stopBackend(); process.exit(); });
process.on('SIGTERM', () => { stopBackend(); process.exit(); });
