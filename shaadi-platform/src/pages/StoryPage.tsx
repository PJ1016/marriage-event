import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { eventDetails } from "../data/eventData";
import { Heart } from "lucide-react";
import FloatingPetals from "../components/FloatingPetals";

const milestones = [
  {
    year: "2022",
    month: "October",
    title: "First Meeting",
    description:
      "A mutual friend's Diwali celebration brought two strangers together. What started as a conversation about food turned into hours of laughter and an undeniable connection.",
    emoji: "✨",
  },
  {
    year: "2023",
    month: "January",
    title: "First Date",
    description:
      "A quiet dinner at a rooftop restaurant in Mumbai. The city lights, the cool breeze, and the warmth of new beginnings — neither of us wanted the evening to end.",
    emoji: "🌙",
  },
  {
    year: "2023",
    month: "June",
    title: "Himachal Adventure",
    description:
      "Our first trip together — trekking through the mountains of Himachal Pradesh. We discovered that we both love chai at 6 AM and terrible map-reading.",
    emoji: "🏔️",
  },
  {
    year: "2024",
    month: "February",
    title: "Goa Getaway",
    description:
      "Sunsets on the beach, fresh seafood, and long walks. We realized that home isn't a place — it's a person.",
    emoji: "🌊",
  },
  {
    year: "2024",
    month: "December",
    title: "The Proposal",
    description: `Under a sky full of stars in Udaipur, ${eventDetails.groomFirstName} got down on one knee. Through happy tears, ${eventDetails.brideFirstName} said yes. The most magical night of our lives.`,
    emoji: "💍",
  },
  {
    year: "2026",
    month: "November",
    title: "The Wedding",
    description:
      "And now, we invite you to witness the next chapter of our story. Join us as we begin forever together.",
    emoji: "💒",
  },
];

export default function StoryPage() {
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
              src="https://assets.mixkit.co/videos/preview/mixkit-wedding-rings-on-a-table-41124-large.mp4"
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
            Our Journey
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl text-white font-light mb-6 leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {eventDetails.brideFirstName}{" "}
            <span className="text-[#c9a96e] italic">&</span>{" "}
            {eventDetails.groomFirstName}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/90 text-lg leading-relaxed"
          >
            A love story written in laughter, adventures, and quiet moments
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-12 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It All Began"
            title="Our Love Story"
            subtitle="Every great love story has a beginning. Here's ours."
          />

          {/* Full story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-[#e8d5b7] mb-20"
          >
            <div className="flex justify-center mb-6">
              <Heart className="w-8 h-8 text-[#c9a96e]" fill="currentColor" />
            </div>
            <p
              className="text-[#6b5744] leading-relaxed text-lg text-center italic"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              "{eventDetails.coupleStory}"
            </p>
          </motion.div>

          {/* Timeline */}
          <SectionHeading
            eyebrow="Milestones"
            title="Our Timeline"
            subtitle="The moments that led us here"
          />

          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#e8d5b7] -translate-x-1/2 hidden md:block" />

            <div className="space-y-8 md:space-y-0">
              {milestones.map((milestone, i) => (
                <motion.div
                  key={milestone.title}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`relative md:flex md:items-center md:gap-8 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } mb-8 md:mb-16`}
                >
                  {/* Content */}
                  <div className="md:w-5/12">
                    <div
                      className={`bg-white rounded-2xl p-6 shadow-sm border border-[#e8d5b7] hover:shadow-md transition-shadow ${
                        i % 2 === 0 ? "md:text-right" : "md:text-left"
                      }`}
                    >
                      <p className="text-xs tracking-widest uppercase text-[#c9a96e] font-sans mb-1">
                        {milestone.month} {milestone.year}
                      </p>
                      <h3
                        className="text-2xl text-[#3d2c1e] mb-2"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {milestone.title}
                      </h3>
                      <p className="text-sm text-[#8a7060] leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex md:w-2/12 justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#f5e6cc] border-2 border-[#c9a96e] flex items-center justify-center text-xl z-10">
                      {milestone.emoji}
                    </div>
                  </div>

                  {/* Spacer */}
                  <div className="md:w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
