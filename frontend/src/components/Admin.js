import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('events'); // events, users, bookings
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '', department: '', dateTime: '', venue: '', price: '', availableTickets: ''
  });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loggedInUser = localStorage.getItem('user');
    if (!loggedInUser || JSON.parse(loggedInUser).role !== 'ADMIN') {
      navigate('/login');
      return;
    }
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    try {
      const [eventsRes, bookingsRes, usersRes] = await Promise.all([
        axios.get('http://localhost:8080/events'),
        axios.get('http://localhost:8080/book'),
        axios.get('http://localhost:8080/users')
      ]);
      setEvents(eventsRes.data);
      setBookings(bookingsRes.data);
      setUsers(usersRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const payload = {
        ...formData,
        price: parseFloat(formData.price),
        availableTickets: parseInt(formData.availableTickets)
      };
      await axios.post('http://localhost:8080/events', payload);
      setMessage('Event added successfully!');
      setFormData({ name: '', department: '', dateTime: '', venue: '', price: '', availableTickets: '' });
      fetchData();
    } catch (err) {
      setMessage('Failed to add event.');
    }
  };

  if (loading) return <div style={{textAlign: 'center', marginTop: '2rem'}}>Loading...</div>;

  return (
    <div style={{ width: '100%', maxWidth: '1000px' }}>
      <h2 className="text-gradient" style={{ marginBottom: '1.5rem' }}>Admin Control Panel</h2>
      
      <div className="tabs">
        <div className={`tab ${activeTab === 'events' ? 'active' : ''}`} onClick={() => setActiveTab('events')}>
          Manage Events
        </div>
        <div className={`tab ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
          Manage Users
        </div>
        <div className={`tab ${activeTab === 'bookings' ? 'active' : ''}`} onClick={() => setActiveTab('bookings')}>
          All Bookings
        </div>
      </div>

      {activeTab === 'events' && (
        <div className="card" style={{ maxWidth: '100%' }}>
          <h3 style={{ marginBottom: '1.5rem', color: '#f8fafc' }}>Add New Event</h3>
          {message && <div style={{ color: '#10b981', marginBottom: '1rem' }}>{message}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-col">
                <div className="form-group">
                  <input type="text" name="name" className="form-control" placeholder="Name" value={formData.name} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-col">
                <div className="form-group">
                  <input type="text" name="department" className="form-control" placeholder="Department" value={formData.department} onChange={handleChange} required />
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-col">
                <div className="form-group">
                  <input type="datetime-local" name="dateTime" className="form-control" placeholder="Date/Time" value={formData.dateTime} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-col">
                <div className="form-group">
                  <input type="text" name="venue" className="form-control" placeholder="Venue" value={formData.venue} onChange={handleChange} required />
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-col">
                <div className="form-group">
                  <input type="number" step="0.01" name="price" className="form-control" placeholder="0" value={formData.price} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-col">
                <div className="form-group">
                  <input type="number" name="availableTickets" className="form-control" placeholder="0" value={formData.availableTickets} onChange={handleChange} required />
                </div>
              </div>
            </div>

            <button type="submit" className="btn-primary w-100" style={{ marginTop: '1rem' }}>Add Event</button>
          </form>
        </div>
      )}

      {activeTab === 'events' && (
        <div className="admin-list-container">
          <h3 className="section-header">Existing Events</h3>
          {events.map(evt => (
            <div key={evt.id} className="admin-list-item">
              <div className="admin-list-info">
                <h4>{evt.name}</h4>
                <p>{evt.venue} | {evt.availableTickets + 50} Capacity | {evt.availableTickets} Left</p>
              </div>
              <div className="admin-list-actions">
                <button className="btn-primary" style={{padding: '0.4rem 1rem'}}>Edit</button>
                <button className="btn-danger" style={{padding: '0.4rem 1rem'}}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'bookings' && (
        <div className="table-container">
          <h3 className="table-title">All Bookings</h3>
          <table>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Student Name</th>
                <th>Event</th>
                <th>Tickets</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>#{b.id}</td>
                  <td>{b.userName}</td>
                  <td>{b.event?.name}</td>
                  <td>{b.ticketsBooked}</td>
                  <td className="total-green">₹{b.totalAmount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="table-container">
          <h3 className="table-title">Manage Users</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>#{u.id}</td>
                  <td>{u.username}</td>
                  <td>{u.email}</td>
                  <td>{u.phoneNumber || 'N/A'}</td>
                  <td>
                    <span className={u.role === 'ADMIN' ? 'total-green' : ''}>
                      {u.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Admin;
