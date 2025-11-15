import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/video-grid.css';

function VideoCard({ video }) {
  return (
    <Link to={`/video/${video.id}`} style={{ textDecoration: 'none' }}>
      <div className="video-card">
        <div className="thumbnail-container">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="video-thumbnail"
          />
          <span className="video-duration">{video.length}</span>
        </div>

        <div className="video-info">
          <img
            src={video.avatar}
            alt={video.author}
            className="video-avatar"
          />
          <div className="video-details">
            <div className="video-title">{video.title}</div>
            <div className="video-meta">
              <span className="video-author">{video.author}</span>
              <span className="video-stats">{video.views}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function VideoGrid({ videos }) {
  return (
    <div className="video-grid">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}

export default VideoGrid;
