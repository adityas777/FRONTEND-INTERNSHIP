import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiGet } from '../api';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }

    apiGet('/user/me')
      .then(setUser)
      .catch(() => { localStorage.clear(); navigate('/login'); });
  }, [navigate]);

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  if (!user) return <div className="page" style={{ color: '#888' }}>Loading...</div>;

  const joined = new Date(user.created_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <>
      <nav>
        <span className="logo">MyApp</span>
        <button onClick={logout}>Log out</button>
      </nav>
      <div className="dashboard-body">
        <h2>Hey, {user.name} 👋</h2>
        <p className="welcome">Welcome to your dashboard. You're successfully authenticated.</p>

        <div className="stats">
          <div className="stat-card">
            <div className="label">Account ID</div>
            <div className="value">#{user.id}</div>
          </div>
          <div className="stat-card">
            <div className="label">Status</div>
            <div className="value" style={{ fontSize: '1rem', color: '#4ade80' }}>Active</div>
          </div>
          <div className="stat-card">
            <div className="label">Member since</div>
            <div className="value" style={{ fontSize: '1rem' }}>{joined}</div>
          </div>
        </div>

        <div className="info-box">
          <h3>Account Details</h3>
          <div className="info-row"><span className="key">Name</span><span>{user.name}</span></div>
          <div className="info-row"><span className="key">Email</span><span>{user.email}</span></div>
          <div className="info-row"><span className="key">Joined</span><span>{joined}</span></div>
        </div>
      </div>
    </>
  );
}
