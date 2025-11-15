import React from 'react';
import '../styles/navbar.css';

function Navbar({ onToggleSidebar, onSearch }) {
  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      onSearch(e.target.value);
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="menu-btn" onClick={onToggleSidebar} title="Menu">
          ☰
        </button>
        <div className="logo">
          <span className="logo-text">▶</span>
          <span className="logo-text">YouTubeClone</span>
        </div>
      </div>

      <div className="navbar-center">
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search"
            onKeyDown={handleSearch}
          />
          <button className="search-btn" title="Search">
            🔍
          </button>
        </div>
      </div>

      <div className="navbar-right">
        <button className="icon-btn" title="Settings">
          ⚙️
        </button>
        <button className="icon-btn" title="Account">
          👤
        </button>
        <div className="user-avatar">SM</div>
      </div>
    </header>
  );
}

export default Navbar;
