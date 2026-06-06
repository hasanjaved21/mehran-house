import { Landmark, Mail, Phone, MapPin, ExternalLink, CalendarDays, Clock, ShieldCheck } from 'lucide-react';
import { GOOGLE_MAPS_LINK, MAP_LOCATION_DETAILS } from '../data';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-emerald-950 text-emerald-100/70 border-t border-emerald-900">
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-900 border border-emerald-800 rounded-xl text-emerald-400">
                <Landmark className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif font-bold text-lg tracking-tight text-white block">
                  MEHRAN
                </span>
                <span className="text-xxs font-mono text-emerald-400 uppercase tracking-widest block -mt-1 font-bold">
                  Farmhouse & Resort
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-emerald-200/60 font-sans">
              Karachi&apos;s premier luxury farmhouse resort. Offering a pristine freshwater pool, water slides, floodlit fields, and comfortable VIP bedrooms in peaceful Memon Goth, Murad Memon Goth.
            </p>
            <div className="flex items-center gap-2 text-xxs font-mono text-emerald-300/80">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>CCTV Protected & Armed Security 24/7</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif font-bold text-sm tracking-widest uppercase mb-4 border-l-2 border-emerald-500 pl-3">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-sans">
              <li>
                <button 
                  onClick={() => setCurrentTab('home')} 
                  className="hover:text-emerald-300 transition-colors focus:outline-none cursor-pointer"
                >
                  Welcome Portal
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentTab('amenities')} 
                  className="hover:text-emerald-300 transition-colors focus:outline-none cursor-pointer"
                >
                  Resort Amenities
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentTab('packages')} 
                  className="hover:text-emerald-300 transition-colors focus:outline-none cursor-pointer"
                >
                  Packages & Pricing
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentTab('gallery')} 
                  className="hover:text-emerald-300 transition-colors focus:outline-none cursor-pointer"
                >
                  Photo Gallery
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentTab('inquiries')} 
                  className="hover:text-emerald-300 transition-colors focus:outline-none cursor-pointer"
                >
                  Submitted Inquiries Board
                </button>
              </li>
            </ul>
          </div>

          {/* Operational timing and SEO focus */}
          <div className="space-y-4">
            <h4 className="text-white font-serif font-bold text-sm tracking-widest uppercase mb-4 border-l-2 border-emerald-500 pl-3">
              Timing & Bookings
            </h4>
            <div className="space-y-3.5 text-xs sm:text-sm leading-relaxed">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-emerald-200 font-bold block">Office Hours:</span>
                  <span className="text-xxs sm:text-xs">09:00 AM - 09:00 PM (Daily)</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CalendarDays className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-emerald-200 font-bold block">Booking Slot Timing:</span>
                  <span className="text-xxs sm:text-xs">Day Picnic / Night Stay / 24 Hours</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-serif font-bold text-sm tracking-widest uppercase mb-4 border-l-2 border-emerald-500 pl-3">
              Get in Touch
            </h4>
            <ul className="space-y-4 text-xs sm:text-sm font-sans">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-bold text-emerald-200 block">Location Code:</span>
                  <span className="text-xxs sm:text-xs text-emerald-100/60 block break-words">
                    {MAP_LOCATION_DETAILS.plusCode}, Memon Goth Grave Yard Rd, Murad Memon Goth, Karachi
                  </span>
                  <a
                    href={GOOGLE_MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xxs text-emerald-300 hover:text-emerald-200 transition-colors mt-1 font-bold"
                  >
                    Open Google Maps <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3 font-mono">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:+923001234567" className="hover:text-white transition-colors">
                  +92 300 1234567
                </a>
              </li>
              <li className="flex items-center gap-3 font-mono">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="mailto:info@mehranfarmhouse.com" className="hover:text-white transition-colors truncate">
                  info@mehranfarmhouse.com
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Lower Copyright section */}
      <div className="bg-emerald-990 border-t border-emerald-900/40 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xxs text-emerald-500/80 font-mono">
            &copy; {currentYear} Mehran Farmhouse. All rights reserved. Registered National Tax Number: 9283011-2.
          </p>
          <div className="flex gap-4 text-xxs text-emerald-500/70 font-mono">
            <span>Karachi, Pakistan</span>
            <span>&bull;</span>
            <span>SEO Optimized</span>
            <span>&bull;</span>
            <span>VIP Family Accommodations Only</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
