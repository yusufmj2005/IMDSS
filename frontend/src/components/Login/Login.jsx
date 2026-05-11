import { useState } from 'react';
import { login, register } from '../../services/api';
import toast from 'react-hot-toast';
import './Login.css';

export default function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error('Please enter username and password');
      return;
    }

    try {
      if (isRegister) {
        await register({ username, password });
        toast.success('Registration successful. Please log in.');
        setIsRegister(false);
      } else {
        const { data } = await login(username, password);
        localStorage.setItem('token', data.access_token);
        toast.success('Logged in successfully');
        onLogin(data.user);
      }
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Authentication failed');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <div className="brand-symbol">🏥</div>
          <h2>Equipment Tracker</h2>
          <p>{isRegister ? 'Create an account' : 'Sign in to your account'}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Username</label>
            <input 
              type="text" 
              value={username} 
              onChange={e => setUsername(e.target.value)}
              placeholder="Enter your username"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="login-btn">
            {isRegister ? 'Register' : 'Sign In'}
          </button>
        </form>
        
        <div className="login-footer">
          <button onClick={() => setIsRegister(!isRegister)} className="switch-mode-btn">
            {isRegister ? 'Already have an account? Sign in' : 'Need an account? Register'}
          </button>
        </div>
      </div>
    </div>
  );
}
