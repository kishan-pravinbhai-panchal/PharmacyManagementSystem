import React from 'react';
import { Link } from 'react-router-dom';

const WHATSAPP_NUMBER = '919876543210'; // Apna real WhatsApp number yahan dalein

const AboutPharmacy = () => {
  const highlights = [
    {
      title: '100% Genuine Medicines',
      desc: 'Directly sourced from authorized distributors with proper batch tracking and expiry checks.',
      bg: 'bg-emerald-50',
      text: 'text-emerald-600',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
    },
    {
      title: 'Registered Pharmacist Care',
      desc: 'Every prescription is reviewed by qualified, registered pharmacists for safe dispensing.',
      bg: 'bg-blue-50',
      text: 'text-blue-600',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
        </svg>
      ),
    },
    {
      title: 'Cold-Chain Storage',
      desc: 'Temperature-controlled storage (2°C–8°C) for insulin, vaccines, and sensitive biologicals.',
      bg: 'bg-sky-50',
      text: 'text-sky-600',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m0-18l3 3m-3-3L9 6m3 15l3-3m-3 3l-3-3M3 12h18M3 12l3-3m-3 3l3 3m15-3l-3-3m3 3l-3 3" />
        </svg>
      ),
    },
    {
      title: 'Smart Live Stock & Billing',
      desc: 'Real-time availability check, 30-day auto-refill reminders, and transparent GST billing.',
      bg: 'bg-amber-50',
      text: 'text-amber-600',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      ),
    },
  ];

  const stats = [
    { label: 'Active Licenses', value: 'Form 20 & 21' },
    { label: 'Valid Until', value: '30 Mar 2031' },
    { label: 'Medicines Stock', value: '1,200+ SKUs' },
    { label: 'Billing Type', value: '100% GST Bill' },
  ];

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Namaste Ramya Medical Store, mujhe pharmacy services aur medicine stock ke baare mein jaankari chahiye.'
  )}`;

  return (
    <section className="min-h-screen w-full bg-slate-50/70 py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero / Intro Header */}
        <div className="rounded-3xl bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-600 text-white p-8 sm:p-12 shadow-lg">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 text-emerald-50 text-xs font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-300"></span>
            Trusted Hospital Campus Pharmacy
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight max-w-3xl">
            About Ramya Medical Store
          </h1>
          <p className="mt-4 text-sm sm:text-base text-emerald-50/90 max-w-2xl leading-relaxed">
            Located within the campus of Geeta Multispeciality Hospital, Deoria, Ramya Medical Store
            provides genuine prescribed medicines, surgical essentials, and healthcare products
            under licensed supervision with modern live-stock transparency.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/medicines"
              className="px-5 py-2.5 rounded-xl bg-white text-emerald-700 hover:bg-emerald-50 text-sm font-bold shadow-sm transition-colors"
            >
              Browse Live Stock
            </Link>
            <Link
              to="/license-details"
              className="px-5 py-2.5 rounded-xl bg-emerald-900/30 hover:bg-emerald-900/40 text-white border border-white/25 text-sm font-semibold transition-colors"
            >
              View License Details
            </Link>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm text-center"
            >
              <p className="text-xl sm:text-2xl font-extrabold text-emerald-700">{item.value}</p>
              <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Highlights Grid */}
        <div className="mt-12 sm:mt-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
              Why Choose Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Safe, Transparent & Automated Pharmacy Care
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all"
              >
                <div className={`w-12 h-12 rounded-xl ${item.bg} ${item.text} flex items-center justify-center mb-4`}>
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance & Store Details Split */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Official Details Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Official Pharmacy Information</h3>
            <dl className="divide-y divide-slate-100 text-sm">
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-slate-500 font-medium">Pharmacy Name</dt>
                <dd className="text-slate-900 font-semibold sm:text-right">Ramya Medical Store</dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-slate-500 font-medium">License Holder</dt>
                <dd className="text-slate-900 font-semibold sm:text-right">Siddhi Pandey</dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-slate-500 font-medium">Form 20 License No.</dt>
                <dd className="text-emerald-700 font-bold sm:text-right">RLF20UP2026007474</dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-slate-500 font-medium">Form 21 License No.</dt>
                <dd className="text-emerald-700 font-bold sm:text-right">RLF21UP2026007463</dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-slate-500 font-medium">Validity</dt>
                <dd className="text-slate-900 font-semibold sm:text-right">Until 30 Mar 2031</dd>
              </div>
              <div className="pt-3">
                <dt className="text-slate-500 font-medium mb-1">Store Address</dt>
                <dd className="text-slate-800 leading-relaxed">
                  U.G.F. In Campus of Geeta Multispeciality Hospital, In Front of Late Mithila
                  Prasad Shahi Gate Deoran, (Khasra No-66MI Parsia Miskari), Sonda, Deoria,
                  Tehsil-Deoria Sadar, Uttar Pradesh - 274001
                </dd>
              </div>
            </dl>
          </div>

          {/* Pharmacist & Support CTA Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 text-white shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full">
                Patient Support & Timings
              </span>
              <h3 className="text-2xl font-bold mt-4">Need Help With a Prescription?</h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Hamari registered pharmacist team aapko sahi substitute, dosage timing, aur live
                stock availability ke liye turant guide karegi.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>Open Daily: 8:00 AM – 10:30 PM</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>Instant GST Invoice on every purchase</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>WhatsApp Rx upload & quick pickup</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-semibold transition-colors"
              >
                Chat on WhatsApp
              </a>
              <Link
                to="/contact"
                className="flex-1 sm:flex-none inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
              >
                Contact Page
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutPharmacy;
