import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/users/login', formData);
      const user = response.data;
      localStorage.setItem('user', JSON.stringify(user));
      
      if (user.role === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/user-dashboard');
      }
      window.location.reload();
    } catch (err) {
      setError(err.response?.data || 'Login failed');
    }
  };

  return (
    <div className="card auth-card">
      <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '2rem' }}>Login</h2>
      {error && <div className="alert error" style={{ color: 'var(--danger-color)', marginBottom: '1rem' }}>{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Password</label>
          <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required />
        </div>
        
        <button type="submit" className="btn-primary w-100" style={{ marginTop: '1rem' }}>Login</button>
      </form>
      
      <div className="auth-link">
        Don't have an account? <Link to="/register">Register here</Link>
      </div>
    </div>
  );
};

export default Login;
