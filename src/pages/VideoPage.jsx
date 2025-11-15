import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import '../styles/video-player.css';

const allVideos = Array.from({ length: 20 }).map((_, i) => ({
  id: i + 1,
  title: `${['React Tutorial', 'Web Development', 'JavaScript Tips', 'CSS Guide', 'Node.js Course'][i % 5]} - Part ${Math.floor(i / 5) + 1}`,
  author: `Creator ${((i % 5) + 1)}`,
  views: `${Math.floor((i + 1) * 12345)} views`,
  length: `${(3 + (i % 15))}:${String((10 + i) % 60).padStart(2, '0')}`,
  thumbnail: `https://picsum.photos/seed/youtube-${i + 1}/640/360`,
  avatar: `https://i.pravatar.cc/40?img=${i + 3}`,
  description:
    'This is a detailed description of the video. Lorem ipsum dolor sit amet, consectetur adipiscing elit.\n\nYou can learn more about this topic by watching other videos in the series. Subscribe to the channel for more content!',
  subscribers: `${Math.floor((i % 5 + 1) * 100000)} subscribers`,
}));

function VideoPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [video, setVideo] = useState(null);
  const [relatedVideos, setRelatedVideos] = useState([]);

  useEffect(() => {
    const videoId = parseInt(id, 10);
    const currentVideo = allVideos.find((v) => v.id === videoId);
    setVideo(currentVideo);

    if (currentVideo) {
      const related = allVideos.filter((v) => v.id !== videoId).slice(0, 12);
      setRelatedVideos(related);
    }
  }, [id]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  const handleSearch = (query) => {
    console.log('Searching for:', query);
  };

  if (!video) {
    return (
      <div>
        <Navbar onToggleSidebar={toggleSidebar} onSearch={handleSearch} />
        <div style={{ display: 'flex' }}>
          <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
          <div className="video-player-container">
            <div style={{ color: '#909090' }}>Video not found</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar onToggleSidebar={toggleSidebar} onSearch={handleSearch} />
      <div style={{ display: 'flex' }}>
        <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
        <div className="video-player-container">
          <div className="video-player-main">
            <div className="video-player-content">
              <div className="player-wrapper">
                <img src={video.thumbnail} alt={video.title} />
              </div>

              <div className="video-title-section">
                <h1>{video.title}</h1>
                <div className="video-stats-row">
                  <span>{video.views}</span>
                  <span>•</span>
                  <span>Uploaded 2 days ago</span>
                </div>
              </div>

              <div className="video-author-section">
                <div className="author-info">
                  <img
                    src={video.avatar}
                    alt={video.author}
                    className="author-avatar"
                  />
                  <div className="author-details">
                    <div className="author-name">{video.author}</div>
                    <div className="author-subscribers">{video.subscribers}</div>
                  </div>
                </div>

                <div className="action-buttons">
                  <button className="subscribe-btn">Subscribe</button>
                  <button className="icon-btn" title="Like">
                    👍
                  </button>
                  <button className="icon-btn" title="Dislike">
                    👎
                  </button>
                  <button className="icon-btn" title="Share">
                    📤
                  </button>
                  <button className="icon-btn" title="Save">
                    📌
                  </button>
                </div>
              </div>

              <div className="video-description">{video.description}</div>
            </div>

            <div className="sidebar-videos">
              <div className="sidebar-videos-title">Up Next</div>
              {relatedVideos.map((v) => (
                <Link
                  key={v.id}
                  to={`/video/${v.id}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div className="sidebar-video-item">
                    <img
                      src={v.thumbnail}
                      alt={v.title}
                      className="sidebar-video-thumbnail"
                    />
                    <div className="sidebar-video-info">
                      <div className="sidebar-video-title">{v.title}</div>
                      <div className="sidebar-video-author">{v.author}</div>
                      <div className="sidebar-video-views">{v.views}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoPage;
