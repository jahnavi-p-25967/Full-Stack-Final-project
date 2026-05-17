import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/events/${id}`);
        setEvent(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching event details', error);
        setLoading(false);
      }
    };
    fetchEventDetails();
  }, [id]);

  if (loading) return <div className="spinner"></div>;
  if (!event) return <h2>Event not found</h2>;

  return (
    <div className="details-container card">
      <h2>{event.name}</h2>
      <div className="details-grid">
        <div className="detail-item"><strong>Department:</strong> {event.department}</div>
        <div className="detail-item"><strong>Date:</strong> {new Date(event.dateTime).toLocaleDateString()}</div>
        <div className="detail-item"><strong>Time:</strong> {new Date(event.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
        <div className="detail-item"><strong>Venue:</strong> {event.venue}</div>
        <div className="detail-item"><strong>Price per Ticket:</strong> ₹{event.price}</div>
        <div className="detail-item highlight">
          <strong>Available Tickets:</strong> {event.availableTickets}
        </div>
      </div>
      
      <div className="actions">
        <Link to="/" className="btn-secondary">Back to Events</Link>
        {event.availableTickets > 0 ? (
          <Link to={`/book/${event.id}`} className="btn-primary">Book Now</Link>
        ) : (
          <button className="btn-disabled" disabled>Sold Out</button>
        )}
      </div>
    </div>
  );
};

export default EventDetails;
