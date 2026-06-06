import React, { ComponentType, useState } from 'react';
import { AMENITIES } from '../data';
import { motion } from 'motion/react';
import { 
  Droplet, 
  Home, 
  Gamepad2, 
  Award, 
  Flame, 
  ShieldAlert, 
  Compass, 
  CircleCheck,
  ChevronRight
} from 'lucide-react';

const ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  Droplet,
  Home,
  Gamepad2,
  Award,
  Flame,
  ShieldAlert
};

export default function AmenitiesTabs() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Highlights' },
    { id: 'water', label: 'Pools & Slides' },
    { id: 'accommodation', label: 'Aircon Rooms' },
    { id: 'indoor', label: 'Indoor Play' },
    { id: 'outdoor', label: 'Outdoors & BBQ' },
    { id: 'security', label: 'Security & Access' }
  ];

  const filteredAmenities = selectedCategory === 'all' 
    ? AMENITIES 
    : AMENITIES.filter(a => a.category === selectedCategory);

  return (
    <section id="amenities-guide" className="py-20 bg-[#fdfcf9] border-t border-stone-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xxs font-mono text-emerald-700 uppercase tracking-widest block font-bold">
            Curated Experiences
          </span>
          <h2 className="font-serif font-light text-3xl sm:text-5xl text-emerald-950 tracking-tight">
            Our Elite <span className="font-bold not-italic text-emerald-800 font-serif">Resort Conveniences</span>
          </h2>
          <p className="text-stone-500 text-sm sm:text-base leading-relaxed">
            Every feature is rigorously maintained, sand-purified, and optimized to ensure your private events and corporate staycations run with uninterrupted luxury.
          </p>
        </div>

        {/* Tab Controls (Bento Pill style) */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {categories.map((cat) => (
            <button
              id={`category-tab-${cat.id}`}
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-250 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-emerald-900 text-[#fdfcf9] shadow-sm font-bold'
                  : 'bg-white text-stone-600 border border-stone-200/60 hover:text-emerald-900 hover:bg-emerald-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dynamic Highlight Cards inside a Bento-styled Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAmenities.map((amenity) => {
            const IconComponent = ICON_MAP[amenity.iconName] || Compass;
            return (
              <motion.div
                id={`amenity-card-${amenity.id}`}
                key={amenity.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="bg-white border border-stone-200/60 rounded-[2rem] p-7 flex flex-col justify-between hover:border-emerald-300 transition-all duration-300 group shadow-xs hover:shadow-md hover:shadow-emerald-900/5"
              >
                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center gap-4 mb-5">
                    <div className="p-3 bg-emerald-50 rounded-2xl group-hover:bg-emerald-100 text-emerald-800 transition-colors shadow-xs">
                      <IconComponent className="w-5.5 h-5.5" />
                    </div>
                    <h3 className="font-sans font-bold text-md text-emerald-950 group-hover:text-emerald-800 transition-colors">
                      {amenity.name}
                    </h3>
                  </div>

                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {amenity.description}
                  </p>
                </div>

                {/* Sub Features Bullet Points */}
                <div className="border-t border-stone-100 pt-5 mt-auto">
                  <span className="text-xxs font-mono text-emerald-700 uppercase tracking-widest block mb-3 font-bold">
                    PREMIUM SPECIFICATIONS:
                  </span>
                  <ul className="space-y-2.5 text-xs">
                    {amenity.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-stone-600">
                        <CircleCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Small Notice */}
        <div className="mt-14 p-5 bg-emerald-50/40 border border-emerald-100/60 rounded-[1.5rem] max-w-2xl mx-auto flex items-center justify-between gap-4 shadow-xs">
          <p className="text-emerald-950 text-xs sm:text-sm font-medium leading-relaxed">
            Interested in bespoke setups (custom caterers, flower decors, sound systems)? Simply prompt your desires inside our Booking Inquiry calculator.
          </p>
          <ChevronRight className="w-5 h-5 text-emerald-700 animate-pulse shrink-0" />
        </div>

      </div>
    </section>
  );
}
