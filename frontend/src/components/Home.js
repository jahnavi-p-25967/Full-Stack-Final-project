import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8080/events')
      .then(res => setEvents(res.data))
      .catch(err => console.error("Error fetching events:", err));
  }, []);

  return (
    <div style={{ width: '100%' }}>
      <div className="card" style={{ textAlign: 'center', margin: '2rem auto', maxWidth: '800px' }}>
        <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '1rem', lineHeight: '1.2' }}>
          Welcome to TechFest<br/>Portal
        </h1>
        <p className="subtitle">
          Connect with the brightest minds across the country. Our platform centralizes the registration and ticket booking process for the flagship technical festivals of top Indian engineering colleges. From coding marathons to robotics championships, secure your spot in minutes.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2.5rem' }}>
          <button className="btn-primary" onClick={() => document.getElementById('discover').scrollIntoView({behavior: 'smooth'})}>Explore Events</button>
          <button className="btn-outline" onClick={() => navigate('/register')}>Join Now</button>
        </div>
      </div>

      <div id="discover" className="discover-section">
        <h2 className="discover-title">Discover Tech Fests</h2>
        <p className="discover-subtitle">Explore the top technical events happening across various domains.</p>
        
        <div className="section-header">
          Upcoming Fests ({events.length})
        </div>

        <div className="events-grid">
          {events.map((evt) => (
            <div key={evt.id} className="event-card">
              <div className="event-header-row">
                <span className="dept-badge">{evt.department}</span>
                <span className="price-text">₹{evt.price}</span>
              </div>
              <h3 className="event-title">{evt.name}</h3>
              <div className="event-info">
                <span>📍</span>
                <span>{evt.venue}</span>
              </div>
              <div className="event-info" style={{marginBottom: '1rem'}}>
                <span>📅</span>
                <span>{new Date(evt.dateTime).toLocaleString()}</span>
              </div>
              <div className="event-footer">
                <div className="capacity-info">
                  Capacity: {evt.availableTickets + (Math.floor(Math.random() * 50))} <br/>
                  <div className="capacity-left">{evt.availableTickets} Left</div>
                </div>
                <button className="btn-primary" style={{padding: '0.4rem 1rem'}} onClick={() => navigate(`/book/${evt.id}`)}>
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
