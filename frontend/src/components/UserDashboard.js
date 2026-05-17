import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      const loggedInUser = localStorage.getItem('user');
      if (!loggedInUser) {
        navigate('/login');
        return;
      }
      
      const user = JSON.parse(loggedInUser);
      try {
        const [bookingsRes, notifsRes] = await Promise.all([
          axios.get(`http://localhost:8080/book/user/${user.id}`),
          axios.get(`http://localhost:8080/notifications/user/${user.id}`)
        ]);
        setBookings(bookingsRes.data);
        setNotifications(notifsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [navigate]);

  if (loading) return <div style={{textAlign: 'center', marginTop: '2rem'}}>Loading...</div>;

  return (
    <div style={{ width: '100%', maxWidth: '1000px' }}>
      
      <div className="tabs" style={{ maxWidth: '400px' }}>
        <div className={`tab ${activeTab === 'bookings' ? 'active' : ''}`} onClick={() => setActiveTab('bookings')}>
          My Bookings
        </div>
        <div className={`tab ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>
          Notifications
        </div>
      </div>

      {activeTab === 'bookings' && (
        <div className="table-container">
          <h3 className="table-title">My Booking History</h3>
          
          {bookings.length === 0 ? (
            <p style={{color: 'var(--text-muted)'}}>You have not booked any events yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Event ID</th>
                  <th>Attendees</th>
                  <th>Count</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id}>
                    <td>#{b.id}</td>
                    <td>{b.event?.id || '--'}</td>
                    <td>1. {b.userName} ({b.department})</td>
                    <td>{b.ticketsBooked}</td>
                    <td className="total-green">₹{b.totalAmount.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="table-container">
          <h3 className="table-title">Notifications</h3>
          {notifications.length === 0 ? (
            <p style={{color: 'var(--text-muted)'}}>No new notifications.</p>
          ) : (
            <ul style={{ listStyleType: 'none', padding: 0 }}>
              {notifications.map((notif) => (
                <li key={notif.id} style={{
                  padding: '1rem',
                  marginBottom: '1rem',
                  backgroundColor: '#1e1e2f',
                  borderRadius: '8px',
                  borderLeft: '4px solid #8b5cf6'
                }}>
                  <p style={{ margin: '0 0 0.5rem 0', color: '#f8fafc' }}>{notif.message}</p>
                  <small style={{ color: 'var(--text-muted)' }}>
                    {new Date(notif.timestamp).toLocaleString()}
                  </small>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
