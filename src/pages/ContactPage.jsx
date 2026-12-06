import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Navigation,
  Send,
  CheckCircle2,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import ReservationSection from '../components/ReservationSection';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';
import { useToast } from '../context/ToastContext';

export default function ContactPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.phone.trim() || form.phone.trim().length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!form.message.trim()) nextErrors.message = 'Please enter your message.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      showToast('Please complete the highlighted fields.', 'error');
      return;
    }

    setErrors({});
    setSent(true);
    showToast('Inquiry received! You can also reach us directly on WhatsApp or phone.');
  };

  const whatsappContactMsg = buildDirectWhatsAppUrl(
    `Hello ${RESTAURANT_INFO.name}, my name is ${form.name || 'a guest'}. ${
      form.message || 'I have an inquiry regarding dining/catering.'
    }`
  );

  return (
    <>
      <PageHead
        title="Contact & Directions"
        description="Visit ENGINEERING RESTAURANT at Dishari Club, Near Cooch Behar Government Engineering College, Cooch Behar, West Bengal. Call +91 7477824896 or message us on WhatsApp."
      />

      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 bg-[#171415] text-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E5B842]">
            Get In Touch
          </span>
          <h1 className="font-serif-display text-4xl sm:text-6xl font-bold">
            Visit Engineering Restaurant
          </h1>
          <p className="text-sm sm:text-base text-[#D8CFC3] max-w-2xl">
            Find us right beside Dishari Club near Cooch Behar Government Engineering College. Call, message on WhatsApp, or drop a message below.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Info Cards + Map */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-3xl bg-white border border-[#E5DAC8] p-6 sm:p-8 shadow-2xs space-y-5">
                <h2 className="font-serif-display text-3xl font-bold text-[#1C1819]">
                  {RESTAURANT_INFO.name}
                </h2>

                <div className="space-y-4 text-sm text-[#463C3E]">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#5A1221] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#1C1819]">Full Address</p>
                      <p>{RESTAURANT_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-[#5A1221] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#1C1819]">Phone &amp; WhatsApp</p>
                      <a href={`tel:${RESTAURANT_INFO.phoneRaw}`} className="hover:text-[#5A1221] font-medium">
                        {RESTAURANT_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-[#5A1221] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#1C1819]">Email Address</p>
                      <a href={`mailto:${RESTAURANT_INFO.email}`} className="hover:text-[#5A1221] font-medium">
                        {RESTAURANT_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-[#5A1221] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#1C1819]">Opening Hours (Sample Timings)</p>
                      {RESTAURANT_INFO.hours.map((h) => (
                        <p key={h.days}>
                          {h.days}: <span className="font-medium text-[#1C1819]">{h.time}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                <div className="pt-3 flex flex-wrap gap-3">
                  <a
                    href={RESTAURANT_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#5A1221] hover:bg-[#3B0A14] text-[#FAF6F0] px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <Navigation className="h-4 w-4 text-[#E5B842]" />
                    Get Directions
                  </a>
                  <a
                    href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#5A1221] text-[#5A1221] hover:bg-[#5A1221] hover:text-[#FAF6F0] px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                  <a
                    href={buildDirectWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EB958] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="rounded-3xl overflow-hidden border border-[#E5DAC8] shadow-sm bg-white h-72 sm:h-80">
                <iframe
                  title="Engineering Restaurant Location Map"
                  src={RESTAURANT_INFO.mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white border border-[#E5DAC8] p-6 sm:p-8 shadow-2xs space-y-6">
                <div className="space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#5A1221]">
                    Send a Message
                  </span>
                  <h2 className="font-serif-display text-3xl font-bold text-[#1C1819]">
                    Contact Form
                  </h2>
                  <p className="text-sm text-[#5B5254]">
                    Have a question about bulk campus orders, group dining, or menu availability? Write to us below.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-[#5A1221] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Full name"
                      className="w-full rounded-xl bg-[#FAF6F0] border border-[#D9CBB8] px-4 py-3 text-sm focus:outline-none focus:border-[#5A1221]"
                    />
                    {errors.name && <p className="text-xs text-[#8E1C28] mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-[#5A1221] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                        placeholder="10-digit mobile number"
                        className="w-full rounded-xl bg-[#FAF6F0] border border-[#D9CBB8] px-4 py-3 text-sm focus:outline-none focus:border-[#5A1221]"
                      />
                      {errors.phone && <p className="text-xs text-[#8E1C28] mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-[#5A1221] mb-1.5">
                        Email (Optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        placeholder="you@example.com"
                        className="w-full rounded-xl bg-[#FAF6F0] border border-[#D9CBB8] px-4 py-3 text-sm focus:outline-none focus:border-[#5A1221]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-[#5A1221] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="How can we help you?"
                      className="w-full rounded-xl bg-[#FAF6F0] border border-[#D9CBB8] px-4 py-3 text-sm focus:outline-none focus:border-[#5A1221]"
                    />
                    {errors.message && <p className="text-xs text-[#8E1C28] mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#5A1221] hover:bg-[#3B0A14] text-[#FAF6F0] py-3.5 px-6 text-sm font-semibold flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4 text-[#E5B842]" />
                    <span>Submit Message</span>
                  </button>
                </form>

                {sent && (
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2 text-sm text-emerald-950">
                    <div className="flex items-center gap-2 font-bold">
                      <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                      <span>Message noted in preview mode!</span>
                    </div>
                    <p className="text-xs text-emerald-900">
                      Since no backend server is connected, you can also send your message straight to our WhatsApp desk for an immediate reply.
                    </p>
                    <a
                      href={whatsappContactMsg}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5A1221] underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Send This Message on WhatsApp
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReservationSection />
    </>
  );
}
