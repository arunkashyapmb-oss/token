import { useEffect, useState } from 'react';
import authService from '../services/authService';
import './Home.css';

export default function Home({ onLogout }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
  }, []);

  const handleLogout = () => {
    onLogout?.();
  };

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="navbar-brand">
          <h1>Welcome App</h1>
        </div>
        <div className="navbar-user">
          {user && <span className="user-name">{user.name}</span>}
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </nav>

      <div className="home-content">
        <div className="welcome-card">
          <h2>Welcome, {user?.name}! 👋</h2>
          <p>You are successfully logged in</p>
          
          <div className="user-info">
            <div className="info-item">
              <span className="label">Name:</span>
              <span className="value">{user?.name}</span>
            </div>
            <div className="info-item">
              <span className="label">Email:</span>
              <span className="value">{user?.email}</span>
            </div>
          </div>

          <div className="features">
            <h3>Features:</h3>
            <ul>
              <li>✨ Beautiful authentication system</li>
              <li>🔒 Secure login & signup</li>
              <li>👤 User profile management</li>
              <li>🚀 Ready to build more</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
