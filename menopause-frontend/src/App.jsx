import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:8085/api';

// Axios Interceptor for JWT
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const Register = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/users/register`, formData);
      setMessage('Registration successful! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setMessage(err.response?.data || 'Registration failed');
    }
  };

  return (
    <div className="glass-card animate-fade-in" style={{ padding: '40px', width: '400px', margin: '100px auto' }}>
      <h2 style={{ marginBottom: '24px', color: 'var(--primary)' }}>Create Account</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Username</label>
          <input type="text" onChange={(e) => setFormData({...formData, username: e.target.value})} required />
        </div>
        <div className="input-group">
          <label>Email</label>
          <input type="email" onChange={(e) => setFormData({...formData, email: e.target.value})} required />
        </div>
        <div className="input-group">
          <label>Password</label>
          <input type="password" onChange={(e) => setFormData({...formData, password: e.target.value})} required />
        </div>
        <button type="submit" className="btn-primary" style={{ width: '100%' }}>Sign Up</button>
      </form>
      {message && <p style={{ marginTop: '16px', textAlign: 'center', color: 'var(--primary)' }}>{message}</p>}
      <p style={{ marginTop: '20px', textAlign: 'center' }}>
        Already have an account? <Link to="/login" style={{ color: 'var(--primary)' }}>Login</Link>
      </p>
    </div>
  );
};

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/users/login`, formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      setMessage(err.response?.data || 'Login failed');
    }
  };

  return (
    <div className="glass-card animate-fade-in" style={{ padding: '40px', width: '400px', margin: '100px auto' }}>
      <h2 style={{ marginBottom: '24px', color: 'var(--primary)' }}>Welcome Back</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Email</label>
          <input type="email" onChange={(e) => setFormData({...formData, email: e.target.value})} required />
        </div>
        <div className="input-group">
          <label>Password</label>
          <input type="password" onChange={(e) => setFormData({...formData, password: e.target.value})} required />
        </div>
        <button type="submit" className="btn-primary" style={{ width: '100%' }}>Login</button>
      </form>
      {message && <p style={{ marginTop: '16px', textAlign: 'center', color: 'red' }}>{message}</p>}
      <p style={{ marginTop: '20px', textAlign: 'center' }}>
        New here? <Link to="/register" style={{ color: 'var(--primary)' }}>Register</Link>
      </p>
    </div>
  );
};

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();
  const [logs, setLogs] = React.useState([]);
  const [showLogForm, setShowLogForm] = React.useState(false);
  const [newLog, setNewLog] = React.useState({ symptom: 'Hot Flash', intensity: 3, notes: '' });

  const fetchLogs = async () => {
    try {
      const res = await axios.get(`${API_URL}/symptoms/user/${user.id}`);
      setLogs(res.data);
    } catch (err) {
      console.error('Failed to fetch logs', err);
    }
  };

  React.useEffect(() => {
    if (user) fetchLogs();
  }, [user]);

  const handleLogSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/symptoms/log`, { ...newLog, userId: user.id });
      setShowLogForm(false);
      fetchLogs();
    } catch (err) {
      alert('Failed to log symptom');
    }
  };

  if (!user) {
    return <div style={{ textAlign: 'center', marginTop: '100px' }}>Please login first</div>;
  }

  // Calculate simple insights
  const symptomFrequency = logs.reduce((acc, log) => {
    acc[log.symptom] = (acc[log.symptom] || 0) + 1;
    return acc;
  }, {});
  const topSymptom = Object.entries(symptomFrequency).sort((a, b) => b[1] - a[1])[0]?.[0] || 'None yet';

  return (
    <div className="animate-fade-in" style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ color: 'var(--primary)' }}>Hello, {user.username}!</h1>
          <p style={{ color: 'var(--text-light)' }}>Track your journey and find balance.</p>
        </div>
        <button 
          onClick={() => { localStorage.clear(); navigate('/login'); }}
          className="btn-primary" 
          style={{ background: '#d63031', padding: '8px 16px' }}
        >
          Logout
        </button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
        {/* Left Column: Log and Insights */}
        <div>
          <div className="glass-card" style={{ padding: '24px', marginBottom: '30px' }}>
            <h3 style={{ marginBottom: '16px' }}>Quick Log</h3>
            <button className="btn-primary" style={{ width: '100%' }} onClick={() => setShowLogForm(!showLogForm)}>
              {showLogForm ? 'Cancel' : 'Log New Symptom'}
            </button>

            {showLogForm && (
              <form onSubmit={handleLogSubmit} style={{ marginTop: '20px' }}>
                <div className="input-group">
                  <label>Symptom</label>
                  <select 
                    style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #e0e0e0' }}
                    onChange={(e) => setNewLog({...newLog, symptom: e.target.value})}
                  >
                    <option>Hot Flash</option>
                    <option>Mood Swing</option>
                    <option>Insomnia</option>
                    <option>Fatigue</option>
                    <option>Joint Pain</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Intensity (1-5)</label>
                  <input type="range" min="1" max="5" value={newLog.intensity} 
                    onChange={(e) => setNewLog({...newLog, intensity: parseInt(e.target.value)})} 
                  />
                  <span style={{ float: 'right' }}>{newLog.intensity}</span>
                </div>
                <div className="input-group">
                  <label>Notes</label>
                  <textarea 
                    style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #e0e0e0' }}
                    onChange={(e) => setNewLog({...newLog, notes: e.target.value})}
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%' }}>Save Log</button>
              </form>
            )}
          </div>

          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '16px' }}>Health Insights</h3>
            <div style={{ padding: '15px', background: 'var(--accent)', borderRadius: '12px' }}>
              <p style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>Top Symptom</p>
              <h4 style={{ fontSize: '1.4rem' }}>{topSymptom}</h4>
            </div>
            <div style={{ marginTop: '15px', padding: '15px', background: '#e1f5fe', borderRadius: '12px' }}>
              <p style={{ fontSize: '0.9rem', color: '#01579b' }}>Total Logs</p>
              <h4 style={{ fontSize: '1.4rem' }}>{logs.length}</h4>
            </div>
          </div>
        </div>

        {/* Right Column: History */}
        <div className="glass-card" style={{ padding: '30px' }}>
          <h3 style={{ marginBottom: '24px' }}>Symptom History</h3>
          {logs.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-light)', marginTop: '40px' }}>No logs yet. Start tracking today!</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {logs.map((log) => (
                <div key={log.id} style={{ 
                  padding: '16px', 
                  borderRadius: '12px', 
                  border: '1px solid #eee', 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'white'
                }}>
                  <div>
                    <h4 style={{ color: 'var(--primary)' }}>{log.symptom}</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>{new Date(log.timestamp).toLocaleDateString()}</p>
                    {log.notes && <p style={{ fontSize: '0.9rem', marginTop: '5px' }}>"{log.notes}"</p>}
                  </div>
                  <div style={{ 
                    padding: '8px 16px', 
                    borderRadius: '20px', 
                    background: log.intensity > 3 ? '#ffebee' : '#f1f8e9',
                    color: log.intensity > 3 ? '#c62828' : '#2e7d32',
                    fontWeight: '600',
                    fontSize: '0.8rem'
                  }}>
                    Level {log.intensity}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
