import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching notifications:', error);
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications(prev =>
        prev.map(notif =>
          notif._id === id ? { ...notif, read: true } : notif
        )
      );
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await api.put('/notifications/read-all');
      setNotifications(prev => prev.map(notif => ({ ...notif, read: true })));
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <>
      <Navbar />
      <div className="container" style={styles.container}>
        <div style={styles.header}>
          <h2>Notifications</h2>
          <button onClick={handleMarkAllAsRead} className="btn btn-outline">
            Mark All as Read
          </button>
        </div>

        {notifications.length === 0 ? (
          <div style={styles.empty}>
            <p>No notifications yet.</p>
          </div>
        ) : (
          <div style={styles.notificationsList}>
            {notifications.map(notif => (
              <div 
                key={notif._id} 
                className="card" 
                style={{
                  ...styles.notificationItem,
                  ...(notif.read ? {} : styles.unread)
                }}
                onClick={() => !notif.read && handleMarkAsRead(notif._id)}
              >
                <div style={styles.notifHeader}>
                  {notif.sender && (
                    <img
                      src={notif.sender.avatar}
                      alt={notif.sender.fullName}
                      style={styles.avatar}
                    />
                  )}
                  <div style={styles.notifContent}>
                    <p style={styles.message}>{notif.message}</p>
                    <span style={styles.time}>
                      {new Date(notif.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  {!notif.read && <span style={styles.badge}>New</span>}
                </div>

                {notif.problem && (
                  <Link to={`/problem/${notif.problem._id}`} style={styles.problemLink}>
                    View Problem: {notif.problem.title}
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

const styles = {
  container: {
    paddingTop: '2rem',
    paddingBottom: '2rem',
    maxWidth: '800px'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem'
  },
  empty: {
    textAlign: 'center',
    padding: '4rem 2rem',
    color: 'var(--text-secondary)'
  },
  notificationsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  notificationItem: {
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  unread: {
    backgroundColor: 'rgba(20, 184, 166, 0.05)',
    borderLeft: '4px solid var(--primary)'
  },
  notifHeader: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'flex-start'
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%'
  },
  notifContent: {
    flex: 1
  },
  message: {
    margin: 0,
    marginBottom: '0.25rem'
  },
  time: {
    fontSize: '14px',
    color: 'var(--text-secondary)'
  },
  badge: {
    padding: '4px 8px',
    backgroundColor: 'var(--primary)',
    color: 'white',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 500
  },
  problemLink: {
    marginTop: '1rem',
    display: 'block',
    color: 'var(--primary)',
    fontSize: '14px'
  }
};

export default Notifications;
