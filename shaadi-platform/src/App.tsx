import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import StoryPage from './pages/StoryPage';
import SchedulePage from './pages/SchedulePage';
import VenuePage from './pages/VenuePage';
import GalleryPage from './pages/GalleryPage';
import RSVPPage from './pages/RSVPPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/story" element={<StoryPage />} />
            <Route path="/schedule" element={<SchedulePage />} />
            <Route path="/venue" element={<VenuePage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/rsvp" element={<RSVPPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
