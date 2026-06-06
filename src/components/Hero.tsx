import { Landmark, Compass, ShieldCheck, Sun, Moon, CalendarCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_IMAGE } from '../data';

interface HeroProps {
  setCurrentTab: (tab: string) => void;
  openBookingWithPackage: (packageId?: string) => void;
}

export default function Hero({ setCurrentTab, openBookingWithPackage }: HeroProps) {
  return (
    <section id="hero" className="relative bg-[#fdfcf9] overflow-hidden py-8 sm:py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Master Bento Grid Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Info Box A (Spans 8 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 bg-emerald-900 text-[#fdfcf9] p-8 sm:p-12 md:p-16 rounded-[2.5rem] flex flex-col justify-between relative overflow-hidden shadow-xs min-h-[500px]"
          >
            {/* Soft decorative background glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.18),transparent)] pointer-events-none" />
            
            <div className="relative z-10 space-y-6 max-w-2.5xl">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-850/60 border border-emerald-800/60 rounded-full text-emerald-300 text-xxs font-mono font-bold tracking-widest uppercase shadow-inner">
                <Compass className="w-3.5 h-3.5 animate-spin-slow text-emerald-400" />
                <span>Karachi&apos;s Ultimate Family & Event Gateway</span>
              </span>
              
              <h1 className="font-serif font-light text-4xl sm:text-5xl md:text-6xl text-[#fdfcf9] leading-tight tracking-tight">
                Escape the city chaos <br />
                into <span className="font-bold font-serif not-italic text-emerald-300">Mehran Resort</span>
              </h1>
              
              <p className="text-emerald-100/95 text-xs sm:text-sm md:text-base font-normal leading-relaxed max-w-xl">
                Experience pure country luxury in Memon Goth, Karachi. Dive into sprawling crystal-clear pools, enjoy floodlit sports, and host unforgettable barbeques with pristine backup power security.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-4 pt-8 border-t border-emerald-800/40 mt-10">
              <button
                id="hero-book-now"
                onClick={() => {
                  setCurrentTab('packages');
                  setTimeout(() => openBookingWithPackage(), 100);
                }}
                className="w-full sm:w-auto px-8 py-4 bg-[#fdfcf9] hover:bg-emerald-50 text-emerald-950 font-bold text-xs uppercase tracking-widest rounded-full shadow-lg hover:shadow-emerald-900/10 active:scale-97 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <CalendarCheck className="w-4 h-4 text-emerald-950 animate-bounce-slow" />
                <span>Secure Your Stay</span>
              </button>
              
              <button
                id="hero-explore-amenities"
                onClick={() => setCurrentTab('amenities')}
                className="w-full sm:w-auto px-6 py-4 bg-emerald-850 hover:bg-emerald-800 text-emerald-200 border border-emerald-800/80 rounded-full font-bold text-xs uppercase tracking-widest active:scale-97 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Compass className="w-4 h-4 text-emerald-400" />
                <span>Explore Amenities</span>
              </button>
            </div>
          </motion.div>

          {/* Panoramic Image Box B (Spans 4 columns) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-4 rounded-[2.5rem] overflow-hidden min-h-[320px] lg:min-h-full relative shadow-sm border border-stone-200/50 group cursor-pointer"
          >
            <img
              src={HERO_IMAGE}
              alt="Mehran Farmhouse Luxury Swimming Pool"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700 brightness-[0.93] saturate-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-emerald-950/10 to-transparent pointer-events-none" />
            <div className="absolute bottom-8 left-8 right-8 text-white space-y-1 z-10">
              <span className="text-xxs font-mono text-emerald-300 uppercase tracking-widest block font-bold">Featured Retreat</span>
              <span className="font-serif italic font-light text-2xl block">Pris-Pure Swimming Pool</span>
            </div>
          </motion.div>

        </div>

        {/* Dynamic Features Sub-Bento Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 mt-10 border-t border-stone-200/50"
        >
          {/* Card 1 */}
          <div className="flex items-center gap-5 p-6 bg-white border border-stone-150 rounded-2xl shadow-xs hover:border-emerald-200 transition-all group">
            <div className="p-3.5 bg-blue-50 rounded-xl text-blue-800 transition-all group-hover:scale-105">
              <Sun className="w-5 h-5 text-blue-700" />
            </div>
            <div>
              <span className="text-emerald-950 text-xs font-bold block">Freshwater Pool</span>
              <span className="text-stone-500 text-[11px] font-mono mt-0.5 block uppercase tracking-wider">Dual Sand Filters</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex items-center gap-5 p-6 bg-white border border-stone-150 rounded-2xl shadow-xs hover:border-emerald-200 transition-all group">
            <div className="p-3.5 bg-amber-50 rounded-xl text-amber-800 transition-all group-hover:scale-105">
              <Moon className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <span className="text-emerald-950 text-xs font-bold block">Air-conditioned Bedrooms</span>
              <span className="text-stone-500 text-[11px] font-mono mt-0.5 block uppercase tracking-wider">VIP Luxury Lounges</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="flex items-center gap-5 p-6 bg-white border border-stone-150 rounded-2xl shadow-xs hover:border-emerald-200 transition-all group">
            <div className="p-3.5 bg-emerald-50 rounded-xl text-emerald-850 transition-all group-hover:scale-105">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <span className="text-emerald-950 text-xs font-bold block">Armed Guard Force</span>
              <span className="text-stone-500 text-[11px] font-mono mt-0.5 block uppercase tracking-wider">8-Ft High Boundaries</span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="flex items-center gap-5 p-6 bg-white border border-stone-150 rounded-2xl shadow-xs hover:border-emerald-200 transition-all group">
            <div className="p-3.5 bg-purple-50 rounded-xl text-purple-800 transition-all group-hover:scale-105">
              <Landmark className="w-5 h-5 text-purple-750" />
            </div>
            <div>
              <span className="text-emerald-950 text-xs font-bold block">100KVA Heavy Generator</span>
              <span className="text-stone-500 text-[11px] font-mono mt-0.5 block uppercase tracking-wider">Instant Auto Transition</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
