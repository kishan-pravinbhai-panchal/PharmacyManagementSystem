import React from 'react';

const WHATSAPP_NUMBER = '919876543210'; // Apna real WhatsApp number (country code ke saath)

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Pharmacy', href: '#about' },
    { name: 'Medicines & Live Stock', href: '#medicines' },
    { name: 'Upload Prescription (Rx)', href: '#contact' },
    { name: 'Contact Info', href: '#contact' },
  ];

  const categories = [
    { name: 'Fever & Pain', href: '#medicines?category=fever-pain' },
    { name: 'Diabetes Care', href: '#medicines?category=diabetes-care' },
    { name: 'Cardiac & BP', href: '#medicines?category=cardiac-care' },
    { name: 'Vitamins & Immunity', href: '#medicines?category=vitamins' },
    { name: 'Stomach & Digestion', href: '#medicines?category=stomach-care' },
  ];

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Namaste AarogyaPlus Pharmacy, mujhe medicine order karni hai / stock check karna hai.'
  )}`;

  return (
    <footer className="w-full bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Column */}
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-emerald-600/20">
                +
              </div>
              <div className="leading-tight">
                <span className="block text-lg font-bold text-white tracking-tight">
                  Aarogya<span className="text-emerald-400">Plus</span>
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
                  Smart Pharmacy
                </span>
              </div>
            </a>

            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              Apki sehat ka bharosemand digital medical store. Live stock check, 30-day auto-refill
              reminders aur instant WhatsApp order facility.
            </p>

            {/* Quick Trust Badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-800 text-emerald-400 text-[11px] font-semibold border border-slate-700">
                100% Genuine
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-800 text-sky-400 text-[11px] font-semibold border border-slate-700">
                GST Bill
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Health Categories */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Health Needs
            </h3>
            <ul className="space-y-2.5">
              {categories.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Order Column */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact & Order
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <svg className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <span>Shop No. 4, Main Road, Ahmedabad, Gujarat - 380005</span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <a href="tel:+919876543210" className="hover:text-emerald-400 transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Open Daily: 8:00 AM – 10:30 PM</span>
              </li>
            </ul>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex w-full sm:w-auto items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-semibold shadow-sm transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.52 3.48A11.82 11.82 0 0012.07 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.33-1.66a11.86 11.86 0 005.74 1.46h.01c6.57 0 11.91-5.34 11.91-11.9 0-3.18-1.24-6.17-3.47-8.42zm-8.44 18.3h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.84 9.84 0 01-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 012.9 7c0 5.45-4.44 9.89-9.91 9.89zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
              </svg>
              Order on WhatsApp
            </a>
          </div>

        </div>

        {/* Bottom Legal & License Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center md:text-left">
          <p>© {new Date().getFullYear()} AarogyaPlus Smart Pharmacy. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>DL No: GJ-20B/21B-XXXXX</span>
            <span className="hidden sm:inline">•</span>
            <span>GSTIN: 24XXXXX0000X1Z5</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
