import { motion } from "framer-motion";
import { MapPin, Phone, Globe, Car, Plane, Train } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { eventDetails } from "../data/eventData";
import FloatingPetals from "../components/FloatingPetals";

const travelOptions = [
  {
    icon: <Plane className="w-6 h-6 text-[#c9a96e]" />,
    title: "By Air",
    description:
      "Indira Gandhi International Airport (DEL) is 12 km away. Taxis and app cabs are readily available.",
  },
  {
    icon: <Train className="w-6 h-6 text-[#c9a96e]" />,
    title: "By Train",
    description:
      "New Delhi Railway Station is 8 km away. Hazrat Nizamuddin Station is 6 km away.",
  },
  {
    icon: <Car className="w-6 h-6 text-[#c9a96e]" />,
    title: "By Car",
    description:
      "Ample parking available on-site. Valet parking service will be provided for all guests.",
  },
];

export default function VenuePage() {
  return (
    <div className="min-h-screen bg-[#fdf8f3] pt-20">
      {/* Hero */}
      <section className="py-16 md:py-32 text-center relative overflow-hidden bg-[#0d0705]">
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
              src="https://assets.mixkit.co/videos/preview/mixkit-grand-mansion-with-a-pool-41134-large.mp4"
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
            Where We Celebrate
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl text-white font-light mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            The Venue
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/90 text-lg"
          >
            A palace fit for a royal celebration
          </motion.p>
        </div>
      </section>

      {/* Venue Details */}
      <section className="py-12 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-8"
            >
              <div>
                <p className="text-xs tracking-[0.3em] uppercase text-[#c9a96e] font-sans mb-3">
                  Venue
                </p>
                <h2
                  className="text-4xl md:text-5xl text-[#3d2c1e] font-light mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {eventDetails.venue.name}
                </h2>
                <p className="text-[#6b5744] leading-relaxed">
                  A magnificent palace hotel that blends Mughal grandeur with
                  contemporary luxury. The perfect backdrop for a royal
                  celebration that you and your guests will remember forever.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#c9a96e] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#3d2c1e] text-sm">
                      Address
                    </p>
                    <p className="text-[#6b5744] text-sm">
                      {eventDetails.venue.address}
                      <br />
                      {eventDetails.venue.city}, {eventDetails.venue.state}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#c9a96e] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#3d2c1e] text-sm">
                      Contact
                    </p>
                    <p className="text-[#6b5744] text-sm">
                      {eventDetails.venue.phone}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-[#c9a96e] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#3d2c1e] text-sm">
                      Website
                    </p>
                    <a
                      href={eventDetails.venue.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#c9a96e] text-sm hover:underline"
                    >
                      {new URL(eventDetails.venue.website).hostname}
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={eventDetails.venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#c9a96e] text-white text-sm tracking-widest uppercase rounded-full hover:bg-[#b8935a] transition-colors"
              >
                <MapPin className="w-4 h-4" />
                Get Directions
              </a>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl overflow-hidden shadow-lg border border-[#e8d5b7] aspect-video lg:aspect-square"
            >
              <iframe
                title="Venue Location Map"
                src={eventDetails.venue.embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Travel */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Getting Here"
            title="Travel Information"
            subtitle="We want your journey to be as smooth as possible"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {travelOptions.map((option, i) => (
              <motion.div
                key={option.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#fdf8f3] rounded-2xl p-6 border border-[#e8d5b7] hover:shadow-md transition-shadow"
              >
                <div className="mb-4">{option.icon}</div>
                <h3
                  className="text-xl text-[#3d2c1e] mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {option.title}
                </h3>
                <p className="text-sm text-[#6b5744] leading-relaxed">
                  {option.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accommodation */}
      <section className="py-12 bg-[#fdf8f3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Stay With Us"
            title="Accommodation"
            subtitle="We've arranged special rates for our guests"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 border border-[#e8d5b7] shadow-sm"
          >
            <p className="text-[#6b5744] leading-relaxed mb-6">
              We have reserved a block of rooms at {eventDetails.venue.name} at
              a special rate for our wedding guests. Please mention{" "}
              <strong className="text-[#3d2c1e]">
                "{eventDetails.accommodation?.discountCode}"
              </strong>{" "}
              when booking to avail the discounted rate. Rooms are available
              from
              {eventDetails.accommodation?.dates}.
            </p>
            <a
              href={`tel:${eventDetails.venue.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#c9a96e] text-[#c9a96e] text-sm tracking-widest uppercase rounded-full hover:bg-[#c9a96e] hover:text-white transition-all duration-300"
            >
              <Phone className="w-4 h-4" />
              Call to Book
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
