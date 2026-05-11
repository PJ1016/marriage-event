import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  targetDate: string;
}

function calculateTimeLeft(targetDate: string): TimeLeft {
  const difference = new Date(targetDate).getTime() - new Date().getTime();
  if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        key={value}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-16 h-16 md:w-20 md:h-20 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center"
      >
        <span
          className="text-2xl md:text-3xl font-light text-white"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {String(value).padStart(2, "0")}
        </span>
      </motion.div>
      <span className="mt-2 text-xs tracking-widest uppercase text-white/70 font-sans">
        {label}
      </span>
    </div>
  );
}

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(
    calculateTimeLeft(targetDate),
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const isOver =
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0 &&
    timeLeft.seconds === 0;

  if (isOver) {
    return (
      <p
        className="text-white/90 text-xl italic"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        Witness the beginning of a timeless story.
      </p>
    );
  }

  return (
    <div className="flex items-start gap-3 md:gap-5">
      <TimeUnit value={timeLeft.days} label="Days" />
      <span className="text-white/50 text-2xl mt-4">:</span>
      <TimeUnit value={timeLeft.hours} label="Hours" />
      <span className="text-white/50 text-2xl mt-4">:</span>
      <TimeUnit value={timeLeft.minutes} label="Mins" />
      <span className="text-white/50 text-2xl mt-4">:</span>
      <TimeUnit value={timeLeft.seconds} label="Secs" />
    </div>
  );
}
