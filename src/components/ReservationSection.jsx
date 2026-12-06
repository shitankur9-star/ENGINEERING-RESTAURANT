import { useState } from 'react';
import { Calendar, Clock, Users, MessageCircle, Info, CheckCircle2 } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { buildReservationWhatsAppUrl } from '../utils/whatsapp';
import { useToast } from '../context/ToastContext';

export default function ReservationSection() {
  const { showToast } = useToast();
  const today = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: today,
    time: '19:30',
    guests: '4',
    requests: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.phone.trim() || form.phone.trim().length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!form.date) nextErrors.date = 'Select a preferred date.';
    if (!form.time) nextErrors.time = 'Select a preferred time.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      showToast('Please complete the required reservation details.', 'error');
      return;
    }

    setErrors({});
    const url = buildReservationWhatsAppUrl(form);
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your table reservation request!');
  };

  return (
    <section
      id="reservation"
      className="py-16 sm:py-24 bg-[#171415] text-[#FAF6F0] relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(circle_at_top_right,#D4A017_0%,transparent_45%),radial-gradient(circle_at_bottom_left,#5A1221_0%,transparent_55%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A017]/40 bg-[#5A1221]/50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B842]">
              Reserve Your Table
            </div>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-bold leading-tight">
              Dine With Comfort at <span className="text-[#E5B842]">Dishari Club</span>
            </h2>
            <p className="text-[#D8CFC3] text-base leading-relaxed">
              Planning a family dinner, birthday celebration, or evening catch-up near Cooch Behar Government Engineering College? Request your table in seconds and send it directly to our hospitality desk on WhatsApp.
            </p>

            <div className="space-y-3 pt-2 text-sm text-[#E9E0D4]">
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#E5B842] shrink-0" />
                <span>{RESTAURANT_INFO.hoursSummary}</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="h-4 w-4 text-[#E5B842] shrink-0" />
                <span>Cozy seating for couples, small groups, and family gatherings</span>
              </div>
            </div>

            <div className="rounded-2xl bg-[#241E20] border border-[#D4A017]/30 p-4 flex items-start gap-3 text-xs text-[#D8CFC3]">
              <Info className="h-4 w-4 text-[#E5B842] shrink-0 mt-0.5" />
              <p>
                <strong className="text-[#FAF6F0]">Reservation Policy:</strong> Submitting this form prepares a WhatsApp reservation request. All table reservations are{' '}
                <strong className="text-[#E5B842]">subject to manual confirmation</strong> by Engineering Restaurant.
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-[#FAF6F0] text-[#1C1819] p-6 sm:p-8 shadow-2xl border border-[#D4A017]/35 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="res-name" className="block text-xs font-bold uppercase tracking-wider text-[#5A1221] mb-1.5">
                    Customer Name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your full name"
                    className="w-full rounded-xl bg-white border border-[#D9CBB8] px-4 py-3 text-sm focus:outline-none focus:border-[#5A1221]"
                  />
                  {errors.name && <p className="text-xs text-[#8E1C28] mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="res-phone" className="block text-xs font-bold uppercase tracking-wider text-[#5A1221] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl bg-white border border-[#D9CBB8] px-4 py-3 text-sm focus:outline-none focus:border-[#5A1221]"
                  />
                  {errors.phone && <p className="text-xs text-[#8E1C28] mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="res-date" className="block text-xs font-bold uppercase tracking-wider text-[#5A1221] mb-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> Date *
                    </span>
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    min={today}
                    value={form.date}
                    onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                    className="w-full rounded-xl bg-white border border-[#D9CBB8] px-3.5 py-3 text-sm focus:outline-none focus:border-[#5A1221]"
                  />
                  {errors.date && <p className="text-xs text-[#8E1C28] mt-1">{errors.date}</p>}
                </div>

                <div>
                  <label htmlFor="res-time" className="block text-xs font-bold uppercase tracking-wider text-[#5A1221] mb-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> Time *
                    </span>
                  </label>
                  <input
                    id="res-time"
                    type="time"
                    value={form.time}
                    onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
                    className="w-full rounded-xl bg-white border border-[#D9CBB8] px-3.5 py-3 text-sm focus:outline-none focus:border-[#5A1221]"
                  />
                  {errors.time && <p className="text-xs text-[#8E1C28] mt-1">{errors.time}</p>}
                </div>

                <div>
                  <label htmlFor="res-guests" className="block text-xs font-bold uppercase tracking-wider text-[#5A1221] mb-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> Guests *
                    </span>
                  </label>
                  <select
                    id="res-guests"
                    value={form.guests}
                    onChange={(e) => setForm((f) => ({ ...f, guests: e.target.value }))}
                    className="w-full rounded-xl bg-white border border-[#D9CBB8] px-3.5 py-3 text-sm focus:outline-none focus:border-[#5A1221]"
                  >
                    {['1', '2', '3', '4', '5', '6', '8', '10', '12+'].map((g) => (
                      <option key={g} value={g}>
                        {g} {g === '1' ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="res-requests" className="block text-xs font-bold uppercase tracking-wider text-[#5A1221] mb-1.5">
                  Special Requests (Optional)
                </label>
                <textarea
                  id="res-requests"
                  rows={2}
                  value={form.requests}
                  onChange={(e) => setForm((f) => ({ ...f, requests: e.target.value }))}
                  placeholder="Window seat, birthday table setup, dietary preferences..."
                  className="w-full rounded-xl bg-white border border-[#D9CBB8] px-4 py-2.5 text-sm focus:outline-none focus:border-[#5A1221]"
                />
              </div>

              <div className="pt-1 space-y-3">
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#5A1221] hover:bg-[#3B0A14] text-[#FAF6F0] py-3.5 px-6 text-sm font-semibold flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4 text-[#E5B842]" />
                  <span>Request Table on WhatsApp</span>
                </button>

                <p className="text-[11px] text-center text-[#5B5254]">
                  Note: Reservations are subject to confirmation by Engineering Restaurant.
                </p>

                {submittedUrl && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                      WhatsApp request prepared! Didn&apos;t open automatically?
                    </span>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#5A1221] underline shrink-0"
                    >
                      Open WhatsApp
                    </a>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
