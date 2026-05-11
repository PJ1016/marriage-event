import { motion } from 'framer-motion';
import { Users, CheckCircle, XCircle, HelpCircle, Mail } from 'lucide-react';
import { useAppSelector } from '../hooks/useAppDispatch';
import dayjs from 'dayjs';

export default function AdminPage() {
  const { entries } = useAppSelector((state) => state.rsvp);

  const attending = entries.filter((e) => e.attending === 'yes');
  const notAttending = entries.filter((e) => e.attending === 'no');
  const maybe = entries.filter((e) => e.attending === 'maybe');
  const totalGuests = attending.reduce((sum, e) => sum + (e.guestCount || 0), 0);

  const stats = [
    {
      icon: <Users className="w-6 h-6 text-[#c9a96e]" />,
      label: 'Total RSVPs',
      value: entries.length,
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-green-500" />,
      label: 'Attending',
      value: attending.length,
    },
    {
      icon: <XCircle className="w-6 h-6 text-red-400" />,
      label: 'Not Attending',
      value: notAttending.length,
    },
    {
      icon: <HelpCircle className="w-6 h-6 text-yellow-500" />,
      label: 'Maybe',
      value: maybe.length,
    },
    {
      icon: <Users className="w-6 h-6 text-blue-500" />,
      label: 'Total Guests',
      value: totalGuests,
    },
  ];

  return (
    <div className="min-h-screen bg-[#fdf8f3] pt-20">
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs tracking-[0.3em] uppercase text-[#c9a96e] font-sans mb-2">
              Admin Dashboard
            </p>
            <h1
              className="text-4xl md:text-5xl text-[#3d2c1e] font-light"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              RSVP Overview
            </h1>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-5 shadow-sm border border-[#e8d5b7] text-center"
              >
                <div className="flex justify-center mb-2">{stat.icon}</div>
                <p
                  className="text-3xl text-[#3d2c1e] font-light"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {stat.value}
                </p>
                <p className="text-xs text-[#8a7060] mt-1 font-sans">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Table */}
          {entries.length === 0 ? (
            <div className="bg-white rounded-2xl p-16 text-center border border-[#e8d5b7]">
              <Mail className="w-12 h-12 text-[#e8d5b7] mx-auto mb-4" />
              <p
                className="text-2xl text-[#3d2c1e] mb-2"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                No RSVPs Yet
              </p>
              <p className="text-[#8a7060] text-sm">
                RSVPs will appear here once guests start responding.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-[#e8d5b7] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#fdf8f3] border-b border-[#e8d5b7]">
                      {[
                        'Name',
                        'Email',
                        'Phone',
                        'Attending',
                        'Guests',
                        'Dietary',
                        'Submitted',
                      ].map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-left text-xs tracking-widest uppercase text-[#8a7060] font-sans font-normal"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {entries.map((entry, i) => (
                      <motion.tr
                        key={entry.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.05 }}
                        className="border-b border-[#f5e6cc] hover:bg-[#fdf8f3] transition-colors"
                      >
                        <td className="px-4 py-3 text-[#3d2c1e] font-medium">
                          {entry.name}
                        </td>
                        <td className="px-4 py-3 text-[#6b5744]">
                          {entry.email}
                        </td>
                        <td className="px-4 py-3 text-[#6b5744]">
                          {entry.phone}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-sans ${
                              entry.attending === 'yes'
                                ? 'bg-green-50 text-green-700'
                                : entry.attending === 'no'
                                ? 'bg-red-50 text-red-600'
                                : 'bg-yellow-50 text-yellow-700'
                            }`}
                          >
                            {entry.attending === 'yes'
                              ? '✓ Yes'
                              : entry.attending === 'no'
                              ? '✗ No'
                              : '? Maybe'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-[#6b5744] text-center">
                          {entry.attending !== 'no' ? entry.guestCount : '—'}
                        </td>
                        <td className="px-4 py-3 text-[#6b5744]">
                          {entry.dietaryRestrictions || '—'}
                        </td>
                        <td className="px-4 py-3 text-[#8a7060] text-xs">
                          {dayjs(entry.submittedAt).format('DD MMM YYYY, HH:mm')}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
