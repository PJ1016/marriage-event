import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { submitRSVP, resetStatus } from '../store/rsvpSlice';
import { eventDetails, siteConfig } from '../data/eventData';
import dayjs from 'dayjs';
import type { RSVPFormData } from '../types';

const rsvpSchema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .min(10, 'Please enter a valid phone number')
    .max(15, 'Phone number is too long'),
  attending: z.enum(['yes', 'no', 'maybe'], {
    required_error: 'Please let us know if you can attend',
  }),
  guestCount: z
    .number({ invalid_type_error: 'Please enter a number' })
    .min(1, 'At least 1 guest')
    .max(10, 'Maximum 10 guests per RSVP'),
  dietaryRestrictions: z.string().max(200, 'Too long').optional().default(''),
  message: z.string().max(500, 'Message too long').optional().default(''),
});

type FormValues = z.infer<typeof rsvpSchema>;

function InputField({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-sans text-[#3d2c1e] tracking-wide">
        {label}
        {required && <span className="text-[#c9a96e] ml-1">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-red-500 text-xs flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  'w-full px-4 py-3 bg-white border border-[#e8d5b7] rounded-xl text-[#3d2c1e] text-sm placeholder-[#b8a090] focus:outline-none focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20 transition-all duration-200';

export default function RSVPPage() {
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector((state) => state.rsvp);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: { guestCount: 1, attending: 'yes' },
  });

  const attending = watch('attending');

  useEffect(() => {
    return () => {
      dispatch(resetStatus());
    };
  }, [dispatch]);

  const onSubmit = (data: FormValues) => {
    dispatch(submitRSVP(data as RSVPFormData));
  };

  const handleReset = () => {
    reset();
    dispatch(resetStatus());
  };

  return (
    <div className="min-h-screen bg-[#fdf8f3] pt-20">
      {/* Hero */}
      <section
        className="py-24 md:py-32 text-center relative overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #c9a96e 0%, #b8935a 50%, #a07840 100%)',
        }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs tracking-[0.4em] uppercase text-white/70 font-sans mb-4"
          >
            You're Invited
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl text-white font-light mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            RSVP
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg"
          >
            Please respond by {dayjs(eventDetails.weddingDate).subtract(1, 'month').format('1st MMMM YYYY')}
          </motion.p>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 md:py-28">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Join Us"
            title="Will You Attend?"
            subtitle="We'd love to celebrate with you. Please fill in your details below."
          />

          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center bg-white rounded-2xl p-12 shadow-sm border border-[#e8d5b7]"
              >
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                </div>
                <h2
                  className="text-4xl text-[#3d2c1e] mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Thank You!
                </h2>
                <p className="text-[#6b5744] mb-8 leading-relaxed">
                  Your RSVP has been received. We're so excited to celebrate
                  with you! We'll be in touch with more details closer to the
                  date.
                </p>
                <button
                  onClick={handleReset}
                  className="px-6 py-3 border border-[#c9a96e] text-[#c9a96e] text-sm tracking-widest uppercase rounded-full hover:bg-[#c9a96e] hover:text-white transition-all duration-300"
                >
                  Submit Another RSVP
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-[#e8d5b7] space-y-6"
                noValidate
              >
                {/* Name */}
                <InputField label="Full Name" error={errors.name?.message} required>
                  <input
                    {...register('name')}
                    type="text"
                    placeholder="Your full name"
                    className={inputClass}
                    autoComplete="name"
                  />
                </InputField>

                {/* Email & Phone */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <InputField label="Email Address" error={errors.email?.message} required>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="your@email.com"
                      className={inputClass}
                      autoComplete="email"
                    />
                  </InputField>
                  <InputField label="Phone Number" error={errors.phone?.message} required>
                    <input
                      {...register('phone')}
                      type="tel"
                      placeholder="+91 98765 43210"
                      className={inputClass}
                      autoComplete="tel"
                    />
                  </InputField>
                </div>

                {/* Attending */}
                <InputField label="Will you be attending?" error={errors.attending?.message} required>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'yes', label: '✓ Yes, I\'ll be there!' },
                      { value: 'no', label: '✗ Sorry, can\'t make it' },
                      { value: 'maybe', label: '? Maybe' },
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        className={`flex items-center justify-center p-3 rounded-xl border-2 cursor-pointer text-xs text-center transition-all duration-200 font-sans ${
                          attending === opt.value
                            ? 'border-[#c9a96e] bg-[#f5e6cc] text-[#3d2c1e]'
                            : 'border-[#e8d5b7] text-[#8a7060] hover:border-[#c9a96e]/50'
                        }`}
                      >
                        <input
                          {...register('attending')}
                          type="radio"
                          value={opt.value}
                          className="sr-only"
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </InputField>

                {/* Guest Count */}
                {attending !== 'no' && (
                  <InputField
                    label="Number of Guests (including yourself)"
                    error={errors.guestCount?.message}
                    required
                  >
                    <input
                      {...register('guestCount', { valueAsNumber: true })}
                      type="number"
                      min={1}
                      max={10}
                      className={inputClass}
                    />
                  </InputField>
                )}

                {/* Dietary */}
                <InputField
                  label="Dietary Restrictions / Allergies"
                  error={errors.dietaryRestrictions?.message}
                >
                  <input
                    {...register('dietaryRestrictions')}
                    type="text"
                    placeholder="e.g. Vegetarian, Nut allergy, Gluten-free..."
                    className={inputClass}
                  />
                </InputField>

                {/* Message */}
                <InputField label="Message for the Couple" error={errors.message?.message}>
                  <textarea
                    {...register('message')}
                    rows={4}
                    placeholder="Share your wishes, a memory, or anything you'd like us to know..."
                    className={`${inputClass} resize-none`}
                  />
                </InputField>

                {/* Error */}
                {status === 'error' && (
                  <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{error ?? 'Something went wrong. Please try again.'}</span>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-4 bg-[#c9a96e] text-white text-sm tracking-widest uppercase rounded-xl hover:bg-[#b8935a] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-sans"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Send RSVP'
                  )}
                </button>

                <p className="text-center text-xs text-[#8a7060]">
                  Please RSVP by {dayjs(eventDetails.weddingDate).subtract(1, 'month').format('1st MMMM YYYY')}. For questions, contact us at{' '}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-[#c9a96e] hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
