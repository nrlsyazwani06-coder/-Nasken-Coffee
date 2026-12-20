import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { FeedbackWidget } from './FeedbackWidget';
import { Breadcrumb } from './Breadcrumb';

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/naskencoffee/' },
  { label: 'Facebook', href: 'https://www.facebook.com/naskencoffee/' },
  { label: 'Tiktok', href: 'https://www.tiktok.com/@naskencoffee' },
  { label: 'Twitter', href: 'https://twitter.com/naskencoffee' },
  { label: 'Youtube', href: 'https://www.youtube.com/@naskencoffee' },
];

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

interface ContactSectionProps {
  onNavigateHome: () => void;
}

export function ContactSection({ onNavigateHome }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please share a few details (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const refId = `NK-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setTopic('General Inquiry');
    setMessage('');
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <div>
      <section className="bg-[#163828] text-white py-12">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-5">
          <Breadcrumb
            currentLabel="Contact Us"
            onNavigateHome={onNavigateHome}
            tone="dark"
          />
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#F5B82E] mb-3">
                NASKEN COFFEE
              </p>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
                Contact Us
              </h1>
            </div>

          <button
            type="button"
            onClick={() => {
              document
                .getElementById('contact-feedback')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#F5B82E] hover:bg-[#F7C752] text-[#17231C] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            Feedback
          </button>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#DFD9CD] rounded-2xl p-7 space-y-5">
            <h2 className="text-xl font-bold text-[#17231C]">Nasken Coffee HQ</h2>
            <p className="text-sm text-[#4D5E53] leading-relaxed">
              Originated in Kelantan with 36+ outlets serving the East Coast community.
            </p>
            <div className="space-y-3 text-sm text-[#314137]">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#163828] shrink-0 mt-1" aria-hidden="true" />
                <span>Jalan Kebun Sultan, 15300 Kota Bharu, Kelantan, Malaysia</span>
              </p>
              <p className="flex items-center gap-3 tabular-nums">
                <Phone className="w-4 h-4 text-[#163828] shrink-0" aria-hidden="true" />
                <span>+60 9-000 0001</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#163828] shrink-0" aria-hidden="true" />
                <span>hello@example.com</span>
              </p>
              <p className="flex items-center gap-3 tabular-nums">
                <Clock className="w-4 h-4 text-[#163828] shrink-0" aria-hidden="true" />
                <span>Daily · 8.00 a.m – 11.00 p.m</span>
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#DFD9CD] rounded-2xl p-7 space-y-5">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5B6B61]">
                STAY CONNECTED
              </p>
              <h3 className="text-2xl font-bold tracking-tight text-[#17231C] leading-snug mt-1.5">
                Direct Contact Us on Social Media
              </h3>
            </div>

            <ul className="divide-y divide-[#DFD9CD] border-t border-b border-[#DFD9CD]">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3 text-sm font-medium text-[#2A3730] hover:text-[#163828] transition-colors group"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#5B6B61] group-hover:text-[#163828] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submittedRef ? (
            <div className="bg-white border border-[#DFD9CD] rounded-2xl p-8 md:p-10 space-y-4">
              <div className="inline-flex items-center gap-2 text-[#163828] font-bold">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span>Inquiry Received</span>
              </div>
              <h2 className="text-2xl font-bold text-[#17231C]">
                Thank you, {name}
              </h2>
              <p className="text-sm text-[#4D5E53] leading-relaxed">
                Your <span className="font-semibold text-[#17231C]">{topic}</span> message
                has been logged under reference{' '}
                <span className="font-mono font-semibold text-[#163828] tabular-nums">
                  {submittedRef}
                </span>
                . Our East Coast team will reply via email or WhatsApp shortly.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 rounded-lg bg-[#163828] hover:bg-[#1F4A35] text-white text-xs font-semibold transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#DFD9CD] rounded-2xl p-7 md:p-8 space-y-5"
            >
              <h2 className="text-xl font-bold text-[#17231C]">Send Us a Message</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#314137] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aiman Hakim"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D4CBB8] rounded-lg text-[#17231C] focus:outline-none focus:border-[#163828]"
                  />
                  {errors.name && (
                    <p className="text-xs text-[#A61919] mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold text-[#314137] mb-1.5"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 010-000 0000"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D4CBB8] rounded-lg text-[#17231C] focus:outline-none focus:border-[#163828]"
                  />
                  {errors.phone && (
                    <p className="text-xs text-[#A61919] mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#314137] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D4CBB8] rounded-lg text-[#17231C] focus:outline-none focus:border-[#163828]"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#A61919] mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold text-[#314137] mb-1.5"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D4CBB8] rounded-lg text-[#17231C] bg-white focus:outline-none focus:border-[#163828]"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Catering & Events">Catering &amp; Company Dinner</option>
                    <option value="Career Application">Career Application</option>
                    <option value="Nasken Rush & Delivery">Nasken Rush &amp; Delivery</option>
                    <option value="Outlet Feedback">Outlet Feedback</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#314137] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help..."
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D4CBB8] rounded-lg text-[#17231C] focus:outline-none focus:border-[#163828]"
                />
                {errors.message && (
                  <p className="text-xs text-[#A61919] mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-[#163828] hover:bg-[#1F4A35] text-white text-sm font-semibold transition-colors"
              >
                Submit Message
              </button>
            </form>
          )}
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pb-12">
        <FeedbackWidget
          onBack={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        />
      </section>
    </div>
  );
}
