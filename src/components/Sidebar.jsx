import React, { useState } from 'react';
import '../styles/sidebar.css';

function Sidebar({ isOpen, onClose }) {
  const [active, setActive] = useState('home');

  const handleLinkClick = (link) => {
    setActive(link);
    if (window.innerWidth <= 768) {
      onClose();
    }
  };

  const links = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'shorts', icon: '📹', label: 'Shorts' },
    { id: 'subscriptions', icon: '📺', label: 'Subscriptions' },
  ];

  const explore = [
    { id: 'trending', icon: '🔥', label: 'Trending' },
    { id: 'music', icon: '🎵', label: 'Music' },
    { id: 'sports', icon: '⚽', label: 'Sports' },
  ];

  const library = [
    { id: 'history', icon: '🕐', label: 'History' },
    { id: 'liked', icon: '👍', label: 'Liked Videos' },
    { id: 'watch-later', icon: '⏱️', label: 'Watch Later' },
  ];

  return (
    <>
      <aside className={`sidebar ${!isOpen ? 'closed' : ''}`}>
        <div className="sidebar-section">
          {links.map((link) => (
            <div
              key={link.id}
              className={`sidebar-link ${active === link.id ? 'active' : ''}`}
              onClick={() => handleLinkClick(link.id)}
            >
              <span className="sidebar-icon">{link.icon}</span>
              <span>{link.label}</span>
            </div>
          ))}
        </div>

        <div className="sidebar-divider"></div>

        <div className="sidebar-section">
          <div className="sidebar-section-title">Explore</div>
          {explore.map((item) => (
            <div
              key={item.id}
              className={`sidebar-link ${active === item.id ? 'active' : ''}`}
              onClick={() => handleLinkClick(item.id)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="sidebar-divider"></div>

        <div className="sidebar-section">
          <div className="sidebar-section-title">Library</div>
          {library.map((item) => (
            <div
              key={item.id}
              className={`sidebar-link ${active === item.id ? 'active' : ''}`}
              onClick={() => handleLinkClick(item.id)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </aside>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
    </>
  );
}

export default Sidebar;
