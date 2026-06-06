import { useState } from 'react';
import { HERO_IMAGE, LOUNGE_IMAGE, POOL_IMAGE } from '../data';
import { Maximize2, X, Sparkles, Navigation } from 'lucide-react';

export default function VisualGallery() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const galleryItems = [
    {
      src: HERO_IMAGE,
      title: 'Panoramic Resort Sunset view',
      category: 'Exterior Complex',
      desc: 'The sweeping sunset sky overhead the premium gated villa complex and illuminated freshwater pool.'
    },
    {
      src: POOL_IMAGE,
      title: 'Aerial View of Turquoise Pool',
      category: 'Aqua Paradise Area',
      desc: 'A gorgeous top-down view showing crystal-clear filtered water, lounging beds, and landscaped gardens.'
    },
    {
      src: LOUNGE_IMAGE,
      title: 'Deluxe Air-conditioned Lounge',
      category: 'Interior Solace',
      desc: 'Fully air-conditioned indoor sitting lounge featuring pristine woodwork, premium sofas, and dual bedroom entry.'
    }
  ];

  return (
    <section id="gallery-showcase" className="py-20 bg-[#fdfcf9] text-stone-800 border-t border-stone-250/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gallery Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 font-sans">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-805 text-xxs font-mono uppercase tracking-widest font-bold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            <span>Pristine Photo Archives</span>
          </div>
          <h2 className="font-serif font-light text-3xl sm:text-5xl text-emerald-950 tracking-tight">
            Take a Visual <span className="font-bold font-serif not-italic text-emerald-800">Tour of Mehran</span>
          </h2>
          <div className="w-16 h-1 bg-emerald-200 mx-auto rounded-full" />
          <p className="text-stone-550 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Explore authentic architectural photography displaying the comfort, elegance, and pure poolside joy tailored for premium retreats.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <div
              id={`gallery-item-${index}`}
              key={index}
              className="bg-white border border-stone-200/80 rounded-[2.5rem] overflow-hidden group hover:border-emerald-350 transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-md hover:shadow-emerald-950/5"
            >
              {/* Image Container with hover zoom */}
              <div className="relative aspect-video overflow-hidden bg-stone-100">
                <img
                  src={item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-[0.95]"
                />
                
                {/* Overlaid expansion icon */}
                <button
                  id={`gallery-expand-${index}`}
                  onClick={() => setSelectedImg(item.src)}
                  className="absolute right-4 bottom-4 p-2.5 bg-emerald-950/90 backdrop-blur-md rounded-xl text-white hover:text-emerald-300 border border-emerald-800 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer shadow-xs"
                  title="Expand Image"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>

                <span className="absolute left-4 top-4 px-3.5 py-1.5 bg-white/95 backdrop-blur-xs border border-stone-200/40 rounded-full text-xxs font-mono text-emerald-850 font-bold uppercase tracking-wider shadow-sm">
                  {item.category}
                </span>
              </div>

              {/* Text labels */}
              <div className="p-6 space-y-2">
                <span className="text-xxs font-mono font-bold tracking-widest text-[#a8a29e] uppercase block">
                  Mehran Suite Profile
                </span>
                <h3 className="font-serif font-bold text-base text-emerald-950 group-hover:text-emerald-850 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-500 leading-relaxed font-sans mt-1">
                  {item.desc}
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* Extended notice under layout */}
        <div className="mt-16 bg-white border border-stone-200 p-6 sm:p-8 rounded-[2rem] flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto shadow-xs">
          <div className="space-y-1">
            <span className="text-emerald-950 text-base font-serif font-bold flex items-center gap-2">
              <Navigation className="w-4 h-4 text-emerald-700 animate-bounce-slow" />
              Physical Inspections Encouraged
            </span>
            <p className="text-stone-500 text-xs sm:text-sm">
              We welcome private corporate visits and family tour groups on midweek business days to preview guest rooms, pools, and generator loads. 
            </p>
          </div>
          
          <a
            href="tel:+923001234567"
            className="px-6 py-3.5 bg-emerald-955 hover:bg-emerald-900 text-[#fdfcf9] font-mono text-xs font-bold uppercase tracking-widest rounded-full transition-all flex items-center shrink-0 cursor-pointer shadow-sm"
          >
            Call Visit Coordinator
          </a>
        </div>

      </div>

      {/* Lightbox Modal overlay for expanding */}
      {selectedImg && (
        <div 
          id="gallery-lightbox-overlay"
          onClick={() => setSelectedImg(null)}
          className="fixed inset-0 z-100 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div className="relative max-w-5xl w-full aspect-video bg-white rounded-[2rem] overflow-hidden shadow-2xl border-none">
            <img
              src={selectedImg}
              alt="Expanded view"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {/* Close button icon */}
            <button
              id="gallery-lightbox-close"
              onClick={() => setSelectedImg(null)}
              className="absolute right-4 top-4 p-2 bg-emerald-900 border border-emerald-800 text-white hover:text-emerald-300 rounded-full transition-all cursor-pointer shadow-md"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

    </section>
  );
}
