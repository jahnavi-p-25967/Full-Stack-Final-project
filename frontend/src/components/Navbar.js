import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">TechFest</Link>
      </div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/">Events</Link>
        {user ? (
          <>
            {user.role === 'ADMIN' && (
              <Link to="/admin">Admin Dashboard</Link>
            )}
            <Link to="/user-dashboard">My Dashboard</Link>
            <span className="nav-user">Hi, {user.username || user.email.split('@')[0]}</span>
            <button onClick={handleLogout} className="btn-danger">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-primary" style={{padding: '0.4rem 1rem'}}>Login</Link>
            <Link to="/register" className="btn-outline" style={{padding: '0.4rem 1rem'}}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
