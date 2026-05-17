import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const BookingForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [formData, setFormData] = useState({
    userName: '',
    email: '',
    department: '',
    ticketsBooked: 1
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:8080/events/${id}`).then(res => setEvent(res.data));
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      const user = JSON.parse(loggedInUser);
      setFormData(prev => ({
        ...prev,
        userName: user.username || user.email.split('@')[0],
        email: user.email
      }));
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.userName || !formData.email || !formData.department) {
      setError('All fields are mandatory.');
      return;
    }
    if (formData.ticketsBooked <= 0) {
      setError('Number of tickets must be at least 1.');
      return;
    }
    if (formData.ticketsBooked > event?.availableTickets) {
      setError(`Cannot book more than ${event.availableTickets} tickets.`);
      return;
    }

    setLoading(true);
    try {
      let payload = { 
        name: formData.userName,
        email: formData.email,
        department: formData.department,
        tickets: formData.ticketsBooked 
      };
      const loggedInUser = localStorage.getItem('user');
      if (loggedInUser) {
        payload.userId = JSON.parse(loggedInUser).id;
      }
      
      const response = await axios.post(`http://localhost:8080/book/${id}`, payload);
      navigate('/summary', { state: { summary: response.data } });
    } catch (err) {
      if (err.response && err.response.data) {
        setError(typeof err.response.data === 'string' ? err.response.data : 'Validation failed.');
      } else {
        setError('Server is unreachable. Please try again.');
      }
      setLoading(false);
    }
  };

  if (!event) return <div style={{textAlign: 'center', marginTop: '2rem'}}>Loading...</div>;

  return (
    <div className="card auth-card">
      <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '2rem' }}>Book Tickets</h2>
      <p style={{textAlign: 'center', color: 'var(--text-muted)', marginBottom: '1.5rem'}}>{event.name}</p>
      
      {error && <div style={{ color: 'var(--danger-color)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" name="userName" className="form-control" value={formData.userName} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Department</label>
          <input type="text" name="department" className="form-control" value={formData.department} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Number of Tickets (Max: {event.availableTickets})</label>
          <input 
            type="number" 
            name="ticketsBooked" 
            className="form-control"
            min="1" 
            max={event.availableTickets} 
            value={formData.ticketsBooked} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div style={{ margin: '1.5rem 0', color: '#10b981', fontWeight: 'bold', fontSize: '1.1rem', textAlign: 'center' }}>
          Total Amount: ₹{formData.ticketsBooked * event.price}
        </div>

        <button type="submit" className="btn-primary w-100" disabled={loading}>
          {loading ? 'Processing...' : 'Confirm Booking'}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
