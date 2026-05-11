import { eventDetails } from '../data/eventData';
import dayjs from 'dayjs';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const weddingDate = dayjs(eventDetails.weddingDate);
  
  return (
    <footer className="bg-[#3d2c1e] text-[#e8d5b7] py-12 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4">
          <h2
            className="text-3xl md:text-4xl text-[#c9a96e]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {eventDetails.brideFirstName} & {eventDetails.groomFirstName}
          </h2>
          <p className="text-sm tracking-widest uppercase text-[#e8d5b7]/80">
            {weddingDate.format('D MMMM YYYY')} · {eventDetails.venue.city}
          </p>

          <div className="flex justify-center gap-6 pt-2">
            {[
              { label: 'Home', path: '/' },
              { label: 'Schedule', path: '/schedule' },
              { label: 'Venue', path: '/venue' },
              { label: 'Gallery', path: '/gallery' },
              { label: 'RSVP', path: '/rsvp' },
            ].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-xs tracking-widest uppercase text-[#e8d5b7]/60 hover:text-[#c9a96e] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-6 border-t border-[#5a3e2b] flex items-center justify-center gap-2 text-xs text-[#e8d5b7]/40">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-[#c9a96e]" fill="currentColor" />
            <span>for our special day</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
