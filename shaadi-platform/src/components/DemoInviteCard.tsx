import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { eventDetails } from '../data/eventData';

/**
 * A standalone "live demo" invitation card — the centrepiece of the
 * marketing homepage. Designed to look stunning in an Instagram screenshot.
 */
export default function DemoInviteCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1200 }}
      className="relative max-w-sm mx-auto"
    >
      {/* Glow behind card */}
      <div className="absolute inset-0 rounded-3xl bg-[#c9a96e]/30 blur-3xl scale-110 -z-10" />

      {/* Card */}
      <div
        className="relative rounded-3xl overflow-hidden border border-[#c9a96e]/40 shadow-2xl"
        style={{
          background:
            'linear-gradient(160deg, #1a0f08 0%, #2d1a0e 40%, #1a0f08 100%)',
        }}
      >
        {/* Top ornament strip */}
        <div
          className="h-1.5 w-full"
          style={{
            background:
              'linear-gradient(90deg, transparent, #c9a96e, #f5d78e, #c9a96e, transparent)',
          }}
        />

        <div className="px-8 py-10 text-center space-y-5">
          {/* Mandala-style ornament */}
          <div className="flex items-center justify-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c9a96e]/60" />
            <span className="text-[#c9a96e] text-xl">✦</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c9a96e]/60" />
          </div>

          <p
            className="text-[10px] tracking-[0.45em] uppercase text-[#c9a96e]/80"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            Together with their families
          </p>

          {/* Names */}
          <div>
            <h2
              className="text-5xl font-light text-white leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {eventDetails.brideFirstName}
            </h2>
            <div className="flex items-center justify-center gap-3 my-1">
              <span className="h-px w-8 bg-[#c9a96e]/40" />
              <Heart className="w-4 h-4 text-[#c9a96e]" fill="currentColor" />
              <span className="h-px w-8 bg-[#c9a96e]/40" />
            </div>
            <h2
              className="text-5xl font-light text-white leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {eventDetails.groomFirstName}
            </h2>
          </div>

          {/* Date badge */}
          <div
            className="inline-block px-5 py-2 rounded-full border border-[#c9a96e]/50 text-[#c9a96e] text-xs tracking-widest uppercase"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            14 · November · 2026
          </div>

          {/* Venue */}
          <div className="space-y-1">
            <p
              className="text-white/90 text-lg"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              The Grand Leela Palace
            </p>
            <p
              className="text-white/40 text-xs tracking-wider"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              New Delhi, India
            </p>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c9a96e]/40" />
            <span className="text-[#c9a96e]/60 text-sm">✦ ✦ ✦</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c9a96e]/40" />
          </div>

          {/* Countdown pills */}
          <div className="flex justify-center gap-2">
            {[
              { v: '180', l: 'Days' },
              { v: '12', l: 'Hours' },
              { v: '34', l: 'Mins' },
            ].map(({ v, l }) => (
              <div
                key={l}
                className="flex flex-col items-center px-3 py-2 rounded-xl border border-[#c9a96e]/25 bg-white/5"
              >
                <span
                  className="text-xl text-white font-light"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {v}
                </span>
                <span
                  className="text-[9px] tracking-widest uppercase text-white/40"
                  style={{ fontFamily: "'Jost', sans-serif" }}
                >
                  {l}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <button
            className="w-full py-3 rounded-xl text-xs tracking-[0.3em] uppercase font-medium transition-all duration-300 hover:shadow-lg hover:shadow-[#c9a96e]/30"
            style={{
              background:
                'linear-gradient(90deg, #c9a96e 0%, #f5d78e 50%, #c9a96e 100%)',
              color: '#1a0f08',
              fontFamily: "'Jost', sans-serif",
            }}
          >
            RSVP Now
          </button>
        </div>

        {/* Bottom ornament strip */}
        <div
          className="h-1.5 w-full"
          style={{
            background:
              'linear-gradient(90deg, transparent, #c9a96e, #f5d78e, #c9a96e, transparent)',
          }}
        />
      </div>

      {/* "Live Demo" badge */}
      <motion.div
        animate={{ rotate: ['-3deg', '3deg', '-3deg'] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        className="absolute -top-4 -right-4 bg-[#c9a96e] text-[#1a0f08] text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full shadow-lg"
        style={{ fontFamily: "'Jost', sans-serif" }}
      >
        Live Demo ✦
      </motion.div>
    </motion.div>
  );
}
