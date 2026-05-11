const { spawn } = require('child_process');
const path = require('path');

// Remove the environment variable that forces Electron to run as generic Node.js
delete process.env.ELECTRON_RUN_AS_NODE;
process.env.NODE_ENV = 'development';

const electronPath = require('electron');

console.log('Starting genuine Electron using:', electronPath);

const child = spawn(electronPath, ['.'], {
  stdio: 'inherit',
  env: process.env,
  windowsHide: false
});

child.on('close', (code) => {
  process.exit(code || 0);
});
