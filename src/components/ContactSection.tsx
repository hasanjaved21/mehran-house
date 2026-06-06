import { MapPin, Phone, Mail, ExternalLink, Milestone, CheckCircle, Navigation, Sparkles } from 'lucide-react';
import { GOOGLE_MAPS_LINK, MAP_LOCATION_DETAILS } from '../data';

export default function ContactSection() {
  const travelStats = [
    { source: 'Malir Cantt Gate 6', duration: '15 Mins', distance: '12 km', route: 'Via Memon Goth Main Road' },
    { source: 'Karachi Jinnah Airport', duration: '25 Mins', distance: '18 km', route: 'Via Jinnah Avenue & Malir Link' },
    { source: 'Gulshan-e-Iqbal', duration: '35 Mins', distance: '28 km', route: 'Via Superhighway / M-9 Bypass' },
    { source: 'Clifton / DHA Karachi', duration: '50 Mins', distance: '45 km', route: 'Via Shahrah-e-Faisal & Malir Halt Route' }
  ];

  return (
    <section id="contact-directions" className="py-20 bg-[#fdfcf9] border-t border-stone-200/50 text-stone-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-800 text-xxs font-mono uppercase tracking-widest font-bold">
            <Navigation className="w-3.5 h-3.5 text-emerald-700" />
            <span>Accessible Memon Goth Location</span>
          </div>
          <h2 className="font-serif font-light text-3xl sm:text-5xl text-emerald-950 tracking-tight">
            How to Reach Us <span className="font-bold font-serif not-italic text-emerald-800">In Karachi</span>
          </h2>
          <div className="w-16 h-1 bg-emerald-200 mx-auto rounded-full" />
          <p className="text-stone-550 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Mehran Farmhouse is situated inside Murad Memon Goth, Gadap Town, Karachi. A peaceful, countryside escape easily reached via paved airport linkages.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Panel: Location Stats & Routes details: 5cols */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            {/* Direct Address address description */}
            <div className="bg-white border border-stone-200 p-6 sm:p-8 rounded-[2rem] space-y-5 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-800">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xxs font-mono text-emerald-700 uppercase tracking-widest font-bold block">
                    Map Coordinates Plus Code:
                  </span>
                  <span className="text-sm font-black text-emerald-950 block tracking-tight font-serif mt-0.5">
                    {MAP_LOCATION_DETAILS.plusCode}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-sm text-stone-605">
                <p className="font-bold text-emerald-950 font-serif">Physical Address:</p>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">
                  {MAP_LOCATION_DETAILS.street}, {MAP_LOCATION_DETAILS.city}
                </p>
                <p className="text-xxs font-mono text-stone-400 leading-normal pt-2.5 border-t border-stone-100">
                  {MAP_LOCATION_DETAILS.description}
                </p>
              </div>

              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-emerald-950 text-[#fdfcf9] hover:bg-emerald-900 font-bold text-xs uppercase tracking-widest rounded-full transition-all text-center flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <span>Launch Google Maps Directions</span>
                <ExternalLink className="w-3.5 h-3.5 text-emerald-300" />
              </a>
            </div>

            {/* Travel metrics guide */}
            <div className="space-y-4">
              <span className="text-xxs font-mono text-emerald-700 uppercase tracking-widest font-bold flex items-center gap-2">
                <Milestone className="w-4 h-4 text-emerald-600" />
                <span>Distance Estimates From Karachi Hubs</span>
              </span>
              
              <div className="grid grid-cols-1 gap-3">
                {travelStats.map((stat, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white border border-stone-200 rounded-2xl hover:border-emerald-250 transition-all font-sans shadow-xxs">
                    <div>
                      <span className="text-xs font-bold text-emerald-950 block">{stat.source}</span>
                      <span className="text-xxs text-stone-500 font-mono block mt-0.5">{stat.route}</span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-black text-emerald-800 font-mono block">{stat.duration}</span>
                      <span className="text-xxs text-stone-400 font-mono block mt-0.5">{stat.distance}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Panel: Simulated map placeholder rendering with premium details: 7cols */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-[2.5rem] p-6 sm:p-8 flex flex-col justify-between shadow-xs relative overflow-hidden min-h-[400px]">
            {/* Graphic Layout Grid imitating complex radar coordinates map */}
            <div className="absolute inset-0 bg-stone-100 flex flex-col justify-between p-8 font-mono select-none pointer-events-none opacity-20">
              <div className="flex justify-between text-xxs text-stone-400">
                <span>COORD: 24.9124° N, 67.2341° E</span>
                <span>GRID: PK-KHI-05</span>
              </div>
              <div className="border border-dashed border-stone-200 w-full h-1/2 rounded flex items-center justify-center">
                <span className="text-xxs text-stone-400 font-sans tracking-widest uppercase">Memon Goth Karachi Grid View</span>
              </div>
              <div className="flex justify-between text-xxs text-stone-400">
                <span>SCALE: 1:12,000</span>
                <span>METRIC: WGS84</span>
              </div>
            </div>

            {/* Simulated Live Compass map view with details pointing coordinates */}
            <div className="relative z-10 flex flex-col justify-between h-full space-y-6">
              <div>
                <span className="text-xxs font-mono text-emerald-800 uppercase tracking-widest font-bold bg-emerald-50 px-2.5 py-1.5 rounded-full border border-emerald-100 inline-block mb-3">
                  Murad Memon Goth Location Guide
                </span>
                
                <h3 className="text-xl font-bold font-serif text-emerald-950 mb-2">
                  Mehran Location Map Marker
                </h3>
                
                <p className="text-stone-500 text-xs leading-relaxed max-w-lg font-sans">
                  Below is the location overview indicating landmark markers. Tap the external map links to directly query standard navigational apps.
                </p>
              </div>

              {/* Graphic map representation using pure Tailwind */}
              <div className="bg-[#fdfcf9] border border-stone-200 rounded-[2rem] p-6 space-y-4 font-sans relative shadow-inner">
                {/* Visual road markers layout */}
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#d6d3d1] shrink-0" />
                    <div>
                      <span className="text-xs font-semibold text-stone-700 block text-xs font-bold text-emerald-950">Grave Yard Road (Memon Goth)</span>
                      <span className="text-xxs text-stone-500 font-sans block mt-0.5">Primary paved entrance linked via beautiful local garden nurseries</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#d6d3d1] shrink-0" />
                    <div>
                      <span className="text-xs font-semibold text-stone-400 block text-xs font-bold text-stone-508">Local landmarks</span>
                      <span className="text-xxs text-stone-450 font-sans block mt-0.5">Memon Goth Central Hospital & Police Station Chowki gate</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-600 animate-pulse shrink-0 shadow-sm shadow-emerald-500" />
                    <div>
                      <span className="text-xs font-black text-emerald-800 block text-xs font-bold">Mehran Farmhouse & Resort</span>
                      <span className="text-xxs text-stone-500 block font-sans mt-0.5">Located exactly behind the secure compound barriers and tree rows</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact numbers desk and mail indicators */}
              <div className="pt-4 border-t border-stone-100 grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <span className="text-stone-400 font-mono block font-bold">Direct enquiries:</span>
                  <a href="tel:+923001234567" className="text-sm font-bold text-emerald-800 hover:text-emerald-950 transition-colors block font-mono">
                    +92 300 1234567
                  </a>
                </div>

                <div className="space-y-1">
                  <span className="text-stone-400 font-mono block font-bold">Official e-mail:</span>
                  <a href="mailto:info@mehranfarmhouse.com" className="text-sm font-bold text-emerald-800 hover:text-emerald-950 transition-colors block font-mono truncate">
                    info@mehranfarmhouse.com
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Small SEO focused paragraphs block */}
        <div className="mt-16 pt-8 border-t border-stone-200/60 grid grid-cols-1 md:grid-cols-3 gap-6 text-xxs text-stone-400 leading-relaxed font-mono">
          <div>
            <span className="text-emerald-900 font-bold block mb-1 font-sans text-[11px]">MEMON GOTH PICNICS</span>
            <span>Murad Memon Goth in Karachi represents the prime countryside belt offering quiet retreats and pure sweet ground water perfect for swimming pools.</span>
          </div>
          <div>
            <span className="text-emerald-900 font-bold block mb-1 font-sans text-[11px]">AIRPORT CONVENIENCE</span>
            <span>Located just 25 minutes from Jinnah international airport terminal, Mehran farmhouse welcomes families seeking local traditional barbeques.</span>
          </div>
          <div>
            <span className="text-emerald-900 font-bold block mb-1 font-sans text-[11px]">GATED FAMILY PROTECTION</span>
            <span>We maintain a strict family-only picnic gate pass policy. All visitor lists are authenticated before layout keys are handed.</span>
          </div>
        </div>

      </div>
    </section>
  );
}
