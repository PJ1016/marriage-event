import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Calendar,
  MapPin,
  Users,
  ChevronDown,
  Sparkles,
  Star,
  MessageCircle,
  Check,
  ArrowRight,
} from "lucide-react";
import CountdownTimer from "../components/CountdownTimer";
import SectionHeading from "../components/SectionHeading";
import FloatingPetals from "../components/FloatingPetals";
import Muggu from "../components/Muggu";
import {
  eventDetails,
  scheduleEvents,
  galleryImages,
  TESTIMONIALS,
  siteConfig,
} from "../data/eventData";
import dayjs from "dayjs";
import MusicToggle from "../components/MusicToggle";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HomePage() {
  const weddingDate = dayjs(eventDetails.weddingDate);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <MusicToggle />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden bg-[#0d0705]">
        {/* Cinematic Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-50"
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-bride-and-groom-walking-in-a-forest-41131-large.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
        </div>

        <FloatingPetals />
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(201,169,110,0.12) 0%, transparent 70%)",
            }}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-[#c9a96e]/8" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-[#c9a96e]/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-[#c9a96e]/3" />
        </div>

        <div className="relative z-10 px-4 space-y-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center gap-3"
          >
            <p 
              className="text-2xl md:text-3xl text-[var(--telugu-gold)] mb-1"
              style={{ fontFamily: "'Gidugu', serif" }}
            >
              శ్రీరస్తు శుభమస్తు
            </p>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--telugu-gold)]/50" />
              <p className="text-[10px] tracking-[0.5em] uppercase text-[var(--telugu-gold)] font-sans">
                Together with their families
              </p>
              <span className="h-px w-10 bg-[var(--telugu-gold)]/50" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1
              className="leading-tight text-white"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              <span className="block text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light">
                {eventDetails.brideFirstName} {eventDetails.brideLastName}
              </span>
              <span
                className="block text-2xl sm:text-3xl md:text-5xl italic my-1"
                style={{
                  background:
                    "linear-gradient(90deg, #c9a96e, #f5d78e, #c9a96e)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                &amp;
              </span>
              <span className="block text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light">
                {eventDetails.groomFirstName} {eventDetails.groomLastName}
              </span>
              <span 
                className="block text-lg md:text-xl tracking-[0.2em] uppercase text-[#c9a96e] mt-6 font-sans"
                style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
              >
                వివాహ ఆహ్వాన పత్రిక
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-4 text-white/80 text-sm font-sans"
          >
            <span className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[#c9a96e]" />
              {weddingDate.format("MMMM D, YYYY")}
            </span>
            <span className="text-[#c9a96e]/40">✦</span>
            <span className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#c9a96e]" />
              {eventDetails.venue.city}, {eventDetails.venue.state}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex justify-center"
          >
            <CountdownTimer targetDate={eventDetails.weddingDate} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <Link
              to="/schedule"
              className="px-8 py-3.5 border border-white/20 text-white/80 text-sm tracking-widest uppercase rounded-full hover:border-[#c9a96e]/60 hover:text-[#c9a96e] transition-all duration-300 font-sans backdrop-blur-sm"
            >
              View Schedule
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] tracking-[0.4em] uppercase text-white/50 font-sans">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          >
            <ChevronDown className="w-5 h-5 text-white/50" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── GALLERY PREVIEW ── */}
      <section
        className="py-16 md:py-32 relative"
        style={{
          background: "linear-gradient(180deg, #1a0f08 0%, #0d0705 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Sample Work"
            title="Stunning Galleries"
            subtitle="Every photo deserves a beautiful frame"
            light
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {galleryImages.slice(0, 4).map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative overflow-hidden rounded-2xl group cursor-pointer ${i === 0 ? "md:row-span-2" : ""}`}
                style={{ aspectRatio: i === 0 ? "3/4" : "1/1" }}
              >
                <img
                  src={img.url}
                  alt={img.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(201,169,110,0.2) 0%, transparent 60%)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white text-sm font-sans translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    {img.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-8 py-3 border border-[#c9a96e]/50 text-[#c9a96e] text-sm tracking-widest uppercase rounded-full hover:bg-[#c9a96e] hover:text-[#1a0f08] transition-all duration-300 font-sans"
            >
              View Full Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section
        className="py-16 md:py-32 relative overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #1a0f08 0%, #0d0705 100%)",
        }}
      >
        <Muggu className="absolute -top-10 -left-10 opacity-10" size={240} />
        <Muggu className="absolute -bottom-10 -right-10 opacity-10 rotate-180" size={240} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Happy Couples"
            title="What They Said"
            subtitle="Real couples, real reactions"
            light
          />
          <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory no-scrollbar scroll-smooth">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="relative min-w-[85%] sm:min-w-[400px] snap-center rounded-3xl p-8 border border-white/10 bg-white/5 backdrop-blur-xl hover:border-[#c9a96e]/40 transition-all duration-500 group"
              >
                <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity">
                  <Sparkles className="w-6 h-6 text-[#c9a96e]" />
                </div>
                <div
                  className="text-7xl leading-none text-[#c9a96e]/40 mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  aria-hidden="true"
                >
                  "
                </div>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, si) => (
                    <Star
                      key={si}
                      className="w-4 h-4 text-[#c9a96e]"
                      fill="currentColor"
                    />
                  ))}
                </div>
                <p className="text-white/80 text-lg leading-relaxed mb-8 font-sans italic font-light">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={t.img}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#c9a96e]/30"
                    />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#c9a96e] rounded-full flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 text-[#1a0f08]" />
                    </div>
                  </div>
                  <div>
                    <p className="text-white text-base font-sans font-medium tracking-wide">
                      {t.name}
                    </p>
                    <p className="text-white/40 text-xs font-sans tracking-[0.2em] uppercase">
                      {t.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-center gap-2 mt-4 md:hidden">
            {TESTIMONIALS.map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-[#c9a96e]/30"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── SCHEDULE PREVIEW ── */}
      <section className="py-16 md:py-32 bg-[#fdf8f3] relative overflow-hidden">
        <Muggu className="absolute -top-12 -right-12 opacity-10" size={260} />
        <Muggu className="absolute -bottom-12 -left-12 opacity-10" size={260} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Big Day"
            title="Day's Schedule"
            subtitle="Every moment planned with love"
          />
          <div className="flex overflow-x-auto gap-6 pb-4 snap-x snap-mandatory no-scrollbar md:grid md:grid-cols-2 lg:grid-cols-3">
            {scheduleEvents.slice(0, 3).map((event, i) => (
              <motion.div
                key={event.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="min-w-[80%] sm:min-w-0 snap-center group bg-white rounded-[2rem] p-8 shadow-sm border border-[#e8d5b7] hover:shadow-xl hover:border-[#c9a96e]/40 transition-all duration-500"
              >
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {event.icon}
                </div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e] font-sans font-bold mb-2">
                  {event.time}
                </p>
                <h3
                  className="text-2xl text-[#3d2c1e] mb-3"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {event.title}
                </h3>
                <p className="text-sm text-[#6b5744] leading-relaxed font-sans">
                  {event.description}
                </p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/schedule"
              className="inline-flex items-center gap-2 px-8 py-3 border border-[#c9a96e] text-[#c9a96e] text-sm tracking-widest uppercase rounded-full hover:bg-[#c9a96e] hover:text-white transition-all duration-300 font-sans"
            >
              Full Schedule <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── INFO CARDS ── */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Calendar className="w-7 h-7 text-[#c9a96e]" />,
                title: "Save the Date",
                value: weddingDate.format("MMMM D, YYYY"),
                sub: weddingDate.format("dddd"),
              },
              {
                icon: <MapPin className="w-7 h-7 text-[#c9a96e]" />,
                title: "Venue",
                value: eventDetails.venue.name,
                sub: `${eventDetails.venue.city}, ${eventDetails.venue.state}`,
              },
              {
                icon: <Users className="w-7 h-7 text-[#c9a96e]" />,
                title: "Ceremony",
                value: "10:00 AM",
                sub: "Reception at 7 PM",
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="text-center p-8 bg-[#fdf8f3] rounded-2xl border border-[#e8d5b7] hover:shadow-md transition-shadow"
              >
                <div className="flex justify-center mb-4">{card.icon}</div>
                <p className="text-xs tracking-widest uppercase text-[#c9a96e] font-sans mb-2">
                  {card.title}
                </p>
                <p
                  className="text-2xl text-[#3d2c1e] mb-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {card.value}
                </p>
                <p className="text-sm text-[#6b5744] font-sans">{card.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section
        className="py-20 md:py-36 text-center relative overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, #0d0705 0%, #1a0f08 50%, #0d0705 100%)",
        }}
      >
        <FloatingPetals />
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(201,169,110,0.1) 0%, transparent 70%)",
            }}
          />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto px-4 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="h-px w-12 bg-[#c9a96e]/40" />
              <span className="text-[#c9a96e] text-lg">✦</span>
              <span className="h-px w-12 bg-[#c9a96e]/40" />
            </div>
            <h2
              className="text-5xl md:text-7xl font-light text-white leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Your dream wedding
              <span
                className="block italic"
                style={{
                  background:
                    "linear-gradient(90deg, #c9a96e, #f5d78e, #c9a96e)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                starts here
              </span>
            </h2>
            <p className="mt-6 text-white/80 text-lg font-sans leading-relaxed">
              Ready to give your guests an experience they'll never forget? DM
              us on Instagram and we'll have your website ready in{" "}
              {siteConfig.deliveryTime}.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 rounded-full text-sm tracking-widest uppercase font-sans font-semibold text-[#1a0f08] hover:shadow-2xl hover:shadow-[#c9a96e]/30 transition-all duration-300"
              style={{
                background: "linear-gradient(90deg, #c9a96e, #f5d78e, #c9a96e)",
              }}
            >
              <MessageCircle className="w-5 h-5" />
              DM Us on Instagram
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-white/50 text-xs font-sans tracking-wider"
          >
            Starting from {siteConfig.pricingFrom} · Delivered in{" "}
            {siteConfig.deliveryTime} · 50+ happy couples
          </motion.p>
        </div>
      </section>
    </div>
  );
}
