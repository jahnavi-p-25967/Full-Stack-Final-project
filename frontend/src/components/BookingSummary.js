import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const BookingSummary = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const summary = location.state?.summary;

  if (!summary) {
    return (
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <h2>No booking details found.</h2>
        <button className="btn-primary" onClick={() => navigate('/')}>Return Home</button>
      </div>
    );
  }

  return (
    <div className="ticket-card">
      <div className="success-icon">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      
      <h2 style={{ marginBottom: '0.5rem', color: 'white' }}>Booking Successful!</h2>
      <p style={{ color: 'var(--text-muted)' }}>Your tickets have been reserved.</p>

      <div className="ticket-box">
        <h3 className="ticket-title">EVENT TICKET</h3>
        
        <div className="ticket-detail">
          Event: <strong>{summary.eventName}</strong>
        </div>
        <div className="ticket-detail">
          Attendee(s):<br/>
          <span style={{ marginLeft: '1rem', color: 'var(--text-muted)' }}>
            1. {summary.userName}
          </span>
        </div>
        <div className="ticket-detail">
          Quantity: <strong>{summary.ticketsBooked} Tickets</strong>
        </div>
        <div className="ticket-detail">
          Total Paid: <strong>₹{summary.totalAmount}</strong>
        </div>
      </div>

      <button className="btn-primary w-100" onClick={() => navigate('/user-dashboard')}>
        View Booking History
      </button>
    </div>
  );
};

export default BookingSummary;
