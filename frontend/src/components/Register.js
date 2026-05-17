import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', email: '', phoneNumber: '', password: '', role: 'USER', otp: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendOtp = async () => {
    setError('');
    setSuccess('');
    if (!formData.email) {
      setError('Please enter your email first to receive an OTP.');
      return;
    }
    setSendingOtp(true);
    try {
      await axios.post('http://localhost:8080/users/send-otp', { email: formData.email });
      setSuccess('OTP sent successfully to your email!');
      setOtpSent(true);
    } catch (err) {
      setError(err.response?.data || 'Failed to send OTP.');
    } finally {
      setSendingOtp(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otpSent) {
      setError('Please verify your email with an OTP before registering.');
      return;
    }
    if (!formData.otp) {
      setError('Please enter the OTP sent to your email.');
      return;
    }
    
    try {
      await axios.post('http://localhost:8080/users/register', formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data || 'Registration failed');
    }
  };

  return (
    <div className="card auth-card">
      <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '2rem' }}>On-Spot Registration</h2>
      {error && <div className="alert error" style={{ color: 'var(--danger-color)', marginBottom: '1rem' }}>{error}</div>}
      {success && <div className="alert success" style={{ color: '#10b981', marginBottom: '1rem' }}>{success}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" name="username" className="form-control" value={formData.username} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Email</label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required style={{ flex: 1 }} />
            <button 
              type="button" 
              onClick={handleSendOtp} 
              disabled={sendingOtp || otpSent}
              className={otpSent ? "btn-outline" : "btn-primary"} 
              style={{ padding: '0 1rem', whiteSpace: 'nowrap' }}
            >
              {sendingOtp ? 'Sending...' : (otpSent ? 'OTP Sent' : 'Send OTP')}
            </button>
          </div>
        </div>

        {otpSent && (
          <div className="form-group">
            <label>Enter 6-Digit OTP</label>
            <input type="text" name="otp" className="form-control" value={formData.otp} onChange={handleChange} placeholder="123456" maxLength="6" required />
          </div>
        )}
        
        <div className="form-group">
          <label>Phone Number</label>
          <input type="tel" name="phoneNumber" className="form-control" value={formData.phoneNumber} onChange={handleChange} />
        </div>
        
        <div className="form-group">
          <label>Password</label>
          <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Account Type</label>
          <select name="role" className="form-control" value={formData.role} onChange={handleChange}>
            <option value="USER">Participant</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>
        
        <button type="submit" className="btn-primary w-100" style={{ marginTop: '1rem' }} disabled={!otpSent}>
          Create Account
        </button>
      </form>
      
      <div className="auth-link">
        Already have an account? <Link to="/login">Login here</Link>
      </div>
    </div>
  );
};

export default Register;
