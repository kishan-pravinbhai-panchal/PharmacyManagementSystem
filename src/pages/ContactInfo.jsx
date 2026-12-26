import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const WHATSAPP_NUMBER = '919876543210'; // Apna real WhatsApp number (country code ke saath)
const DISPLAY_PHONE = '+91 98765 43210';
const PHARMACY_ADDRESS =
  'U.G.F. In Campus of Geeta Multispeciality Hospital, In Front of Late Mithila Prasad Shahi Gate Deoran, (Khasra No-66MI Parsia Miskari), Sonda, Deoria, Tehsil-Deoria Sadar, Uttar Pradesh - 274001';

const FAQS = [
  {
    q: 'Kya mujhe prescription medicines ke liye Rx upload karna hoga?',
    a: 'Haan, Schedule H/H1 ya Rx-required medicines ke liye pharmacist verification zaroori hai. Aap WhatsApp par photo bhej sakte hain.',
  },
  {
    q: 'Kya mujhe GST bill milega?',
    a: 'Bilkul. Har confirmed order ke saath licensed GST invoice aur batch details provide ki jaati hain.',
  },
  {
    q: 'Out-of-stock medicine ke liye kaise pata chalega?',
    a: 'Medicines page par "Notify When Back in Stock" dabane ke baad ya WhatsApp par query bhejne par restock update mil jata hai.',
  },
];

const ContactInfo = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    topic: 'Medicine Stock Check',
    message: '',
  });
  const [ticketId, setTicketId] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const generated = `RM-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(generated);
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Namaste Ramya Medical Store (${formData.topic}), mujhe sahayata chahiye.${
      formData.message.trim() ? ` Details: ${formData.message.trim()}` : ''
    }`
  )}`;

  const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    PHARMACY_ADDRESS
  )}`;

  return (
    <section id="contact" className="min-h-screen w-full bg-slate-50/70 py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="max-w-3xl mb-10">
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
            <Link to="/" className="hover:text-emerald-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-emerald-700 font-semibold">Contact Info</span>
          </nav>
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-1">
            24/7 Digital Helpdesk
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Contact Ramya Medical Store
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            Stock inquiry, prescription verification, ya doorstep/pickup order ke liye seedha
            WhatsApp, call, ya ticket form ka use karein.
          </p>
        </div>

        {/* Quick Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <h2 className="text-base font-bold text-slate-900">Licensed Premises</h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                {PHARMACY_ADDRESS}
              </p>
            </div>
            <a
              href={mapSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Open in Google Maps →
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>
              <h2 className="text-base font-bold text-slate-900">Phone &amp; Store Timings</h2>
              <p className="text-sm font-semibold text-slate-800 mt-1.5">{DISPLAY_PHONE}</p>
              <p className="text-xs text-slate-500 mt-1">Open Daily: 8:00 AM – 10:30 PM</p>
            </div>
            <a
              href={`tel:${WHATSAPP_NUMBER}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              Call Pharmacy Desk →
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 text-white shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full">
                Instant Rx &amp; Billing
              </span>
              <h2 className="text-lg font-bold mt-3">Order on WhatsApp</h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                Prescription ki photo bhejein aur live stock + GST estimate turant paayein.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Form + FAQ Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">Send an Automated Inquiry</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Submit karte hi ek instant support Ticket ID generate ho jayegi.
            </p>

            {ticketId && (
              <div className="mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
                <p className="font-bold">Ticket Generated: {ticketId}</p>
                <p className="text-xs text-emerald-800 mt-0.5">
                  Hamari team aapki inquiry ({formData.topic}) review karegi. Fast reply ke liye
                  neeche WhatsApp par bhi bhej sakte hain.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Verma"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Inquiry Topic
                </label>
                <select
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Medicine Stock Check">Medicine Stock Check</option>
                  <option value="Prescription (Rx) Upload">Prescription (Rx) Upload</option>
                  <option value="30-Day Auto-Refill Setup">30-Day Auto-Refill Setup</option>
                  <option value="GST Bill / License Verification">GST Bill / License Verification</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Medicine Names / Message
                </label>
                <textarea
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Apni medicine list ya sawal yahan likhein..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  Generate Ticket
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-semibold transition-colors"
                >
                  Send via WhatsApp
                </a>
              </div>
            </form>
          </div>

          {/* FAQ & Compliance Links */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Quick FAQs</h2>
              <div className="divide-y divide-slate-100">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="w-full text-left flex items-start justify-between gap-3 text-sm font-semibold text-slate-900 hover:text-emerald-700 cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <span className="text-emerald-600 font-bold shrink-0">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-emerald-50/80 rounded-2xl border border-emerald-200 p-6">
              <h3 className="text-sm font-bold text-emerald-950">Official License Verification</h3>
              <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                Form 20 (RLF20UP2026007474) aur Form 21 (RLF21UP2026007463) licenses valid until 30
                Mar 2031.
              </p>
              <Link
                to="/license-details"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
              >
                View Full License Details →
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactInfo;
