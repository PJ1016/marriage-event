import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { scheduleEvents } from '../data/eventData';
import FloatingPetals from '../components/FloatingPetals';

export default function SchedulePage() {
  return (
    <div className="min-h-screen bg-[#fdf8f3] pt-20">
      {/* Hero */}
      <section
        className="py-16 md:py-32 text-center relative overflow-hidden bg-[#0d0705]"
      >
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-40"
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-people-dancing-at-a-party-41135-large.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#fdf8f3]" />
        </div>

        <FloatingPetals />
        
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(201,169,110,0.15) 0%, transparent 70%)",
            }}
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs tracking-[0.4em] uppercase text-[#c9a96e] font-sans mb-4"
          >
            14 November 2026
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl text-white font-light mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Day's Schedule
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/90 text-lg"
          >
            Every moment of our special day, planned with love
          </motion.p>
        </div>
      </section>

      {/* Schedule */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Celebration"
            title="Wedding Day Events"
            subtitle="Join us for each beautiful moment"
          />

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-[#e8d5b7]" />

            <div className="space-y-6">
              {scheduleEvents.map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative flex gap-6"
                >
                  {/* Icon bubble */}
                  <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full bg-white border-2 border-[#e8d5b7] flex items-center justify-center text-2xl shadow-sm">
                    {event.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-[#e8d5b7] hover:shadow-md transition-shadow mb-2">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <p className="text-xs tracking-widest uppercase text-[#c9a96e] font-sans mb-1">
                          {event.time}
                        </p>
                        <h3
                          className="text-2xl text-[#3d2c1e]"
                          style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                          {event.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-[#6b5744] leading-relaxed mb-3">
                      {event.description}
                    </p>
                    {event.location && (
                      <div className="flex items-center gap-1.5 text-xs text-[#8a7060]">
                        <MapPin className="w-3.5 h-3.5 text-[#c9a96e]" />
                        <span>{event.location}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="pb-20">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#f5e6cc] rounded-2xl p-8 border border-[#e8d5b7]"
          >
            <p className="text-xs tracking-widest uppercase text-[#c9a96e] font-sans mb-3">
              Please Note
            </p>
            <p
              className="text-xl text-[#3d2c1e] mb-3"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Dress Code: Traditional / Festive Attire
            </p>
            <p className="text-sm text-[#6b5744] leading-relaxed">
              We encourage our guests to wear traditional Indian attire or
              festive western wear. The colour palette for the day is gold,
              ivory, and deep red. Please avoid wearing white or black.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
