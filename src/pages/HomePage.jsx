import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import VideoGrid from '../components/VideoGrid';
import '../styles/video-grid-container.css';

const sampleVideos = Array.from({ length: 20 }).map((_, i) => ({
  id: i + 1,
  title: `${['React Tutorial', 'Web Development', 'JavaScript Tips', 'CSS Guide', 'Node.js Course'][i % 5]} - Part ${Math.floor(i / 5) + 1}`,
  author: `Creator ${((i % 5) + 1)}`,
  views: `${Math.floor((i + 1) * 12345)} views`,
  length: `${(3 + (i % 15))}:${String((10 + i) % 60).padStart(2, '0')}`,
  thumbnail: `https://picsum.photos/seed/youtube-${i + 1}/640/360`,
  avatar: `https://i.pravatar.cc/40?img=${i + 3}`,
  description:
    'This is a sample description to show how the video card will display meta information. Check out more videos in this series!',
}));

function HomePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  const handleSearch = (query) => {
    console.log('Searching for:', query);
  };

  return (
    <div>
      <Navbar onToggleSidebar={toggleSidebar} onSearch={handleSearch} />
      <div style={{ display: 'flex' }}>
        <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
        <div className="video-grid-container">
          <div className="video-grid-header">
            <h1>Recommended</h1>
            <p>Tailored for you</p>
          </div>
          <VideoGrid videos={sampleVideos} />
        </div>
      </div>
    </div>
  );
}

export default HomePage;
