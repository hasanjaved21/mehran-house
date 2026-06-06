import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  MapPin, 
  Phone, 
  CalendarDays, 
  DollarSign, 
  MessageSquare,
  Sparkles,
  Users,
  Utensils,
  Flame,
  Gamepad2,
  Lock,
  Star,
  Quote
} from 'lucide-react';

import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import AmenitiesTabs from './components/AmenitiesTabs';
import BookingForm from './components/BookingForm';
import InquiryInbox from './components/InquiryInbox';
import VisualGallery from './components/VisualGallery';
import ContactSection from './components/ContactSection';

import { PACKAGES, TESTIMONIALS, GOOGLE_MAPS_LINK } from './data';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedPackageId, setSelectedPackageId] = useState<string | undefined>(undefined);
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);

  // Take package code and scroll down
  const handleOpenBooking = (packageId?: string) => {
    if (packageId) {
      setSelectedPackageId(packageId);
    }
    setCurrentTab('packages');
    setTimeout(() => {
      const el = document.getElementById('reservation-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  const triggerInquiryRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#fdfcf9] text-stone-800 flex flex-col justify-between selection:bg-emerald-800 selection:text-[#fdfcf9]">
      
      {/* Sticky Top-level Navigation */}
      <Header 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        openBookingWithPackage={handleOpenBooking} 
      />

      {/* Main Multi-Tab Route Pages Container */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* WELCOME PORTAL (HOME TAB) */}
          {currentTab === 'home' && (
            <motion.div
              key="home-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-0"
            >
              {/* Premium Hero Slider Banner */}
              <Hero 
                setCurrentTab={setCurrentTab} 
                openBookingWithPackage={handleOpenBooking} 
              />

              {/* Bento Core Value Highlights */}
              <section className="py-20 bg-white border-t border-stone-200/55">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  
                  {/* Title block */}
                  <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-800 text-xxs font-mono uppercase tracking-widest font-bold mb-3 shadow-xxs">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Luxury Redefined</span>
                    </div>
                    <h2 className="font-serif font-light text-3xl sm:text-5xl text-emerald-955 tracking-tight">
                      Why Pick <span className="font-bold font-serif not-italic text-emerald-800">Mehran Farmhouse?</span>
                    </h2>
                    <div className="w-16 h-1 bg-emerald-250 mx-auto rounded-full" />
                    <p className="text-stone-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
                      We blend pastoral quietness with premium backup tech (automatic diesel generator, high-pressure sand pool filtration, CCTV security) to guarantee seamless vacation days.
                    </p>
                  </div>

                  {/* Highlight Grid boxes */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    
                    {/* Highlight Box 1 */}
                    <div className="p-8 bg-[#fdfcf9] border border-stone-200 rounded-[2rem] space-y-5 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-950/5 transition-all group shadow-xs">
                      <div className="p-3 bg-teal-50 border border-teal-150 rounded-2xl text-teal-850 w-fit shrink-0">
                        <Compass className="w-6 h-6" />
                      </div>
                      <h4 className="font-serif font-bold text-lg text-emerald-950 group-hover:text-emerald-800 transition-all">
                        Pure Sand-Bed Filtration
                      </h4>
                      <p className="text-stone-500 text-xs sm:text-sm leading-relaxed">
                        Unlike standard local swimming pools in Gadap utilizing stale storage, Mehran maintains heavy-grade sand-purification filters, ensuring crystal-clean swimming water.
                      </p>
                    </div>

                    {/* Highlight Box 2 */}
                    <div className="p-8 bg-[#fdfcf9] border border-stone-200 rounded-[2rem] space-y-5 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-950/5 transition-all group shadow-xs">
                      <div className="p-3 bg-red-50 border border-red-150 rounded-2xl text-red-850 w-fit shrink-0">
                        <Lock className="w-6 h-6" />
                      </div>
                      <h4 className="font-serif font-bold text-lg text-emerald-955 group-hover:text-emerald-800 transition-all">
                        Armed Gated Protection
                      </h4>
                      <p className="text-stone-500 text-xs sm:text-sm leading-relaxed">
                        Your guests deserve professional security. Our resort features 8-foot high double-brick boundaries, armed gate sentries, visitor pass check, and 24/7 CCTV setups.
                      </p>
                    </div>

                    {/* Highlight Box 3 */}
                    <div className="p-8 bg-[#fdfcf9] border border-stone-200 rounded-[2rem] space-y-5 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-950/5 transition-all group shadow-xs">
                      <div className="p-3 bg-emerald-100/55 border border-emerald-200 rounded-2xl text-emerald-800 w-fit shrink-0">
                        <CalendarDays className="w-6 h-6" />
                      </div>
                      <h4 className="font-serif font-bold text-lg text-emerald-955 group-hover:text-emerald-800 transition-all">
                        Uninterrupted Operations
                      </h4>
                      <p className="text-stone-500 text-xs sm:text-sm leading-relaxed">
                        Beat off-peak grid load shedding. Our heavy automatic 100KVA standby diesel generator runs all indoor splits, pool lighting arrays, and outdoor lighting smoothly.
                      </p>
                    </div>

                  </div>

                </div>
              </section>

              {/* Short Packages teaser overview */}
              <section className="py-20 bg-[#fdfcf9] border-t border-stone-200/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  
                  {/* Heading header */}
                  <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
                    <div className="space-y-3">
                      <span className="text-xxs font-mono text-emerald-700 uppercase tracking-widest block font-bold">
                        Tailored Stay Tariffs
                      </span>
                      <h3 className="font-serif font-light text-3xl sm:text-5xl text-emerald-950 tracking-tight">
                        Our Curated <span className="font-bold font-serif not-italic text-emerald-800">Stay Packages</span>
                      </h3>
                      <p className="text-stone-550 text-xs sm:text-sm max-w-xl">
                        Review our competitive slots and midweek discount schedules. Click any package stay to calculate guest rates live.
                      </p>
                    </div>

                    <button
                      id="view-all-packages-teaser"
                      onClick={() => setCurrentTab('packages')}
                      className="px-6 py-3 bg-white hover:bg-emerald-50 border border-stone-250 text-xxs font-mono font-bold uppercase tracking-widest rounded-full text-emerald-800 cursor-pointer shadow-xs transition-all"
                    >
                      Compare Full Rates
                    </button>
                  </div>

                  {/* Packages teaser cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {PACKAGES.map((pkg) => (
                      <div
                        id={`teaser-card-${pkg.id}`}
                        key={pkg.id}
                        className="bg-white border border-stone-200/80 rounded-[2.5rem] p-6.5 flex flex-col justify-between hover:border-emerald-305 hover:shadow-md transition-all duration-300"
                      >
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-150 rounded-full text-xxs font-mono font-bold text-emerald-800 uppercase">
                              {pkg.duration}
                            </span>
                            <span className="text-xxs text-stone-400 font-mono font-bold">
                              Includes: {pkg.maxGuestsIncluded} guests
                            </span>
                          </div>

                          <h4 className="font-serif font-bold text-lg text-emerald-950 leading-tight">
                            {pkg.name}
                          </h4>
                          
                          <p className="text-stone-500 text-xs leading-relaxed truncate">
                            {pkg.description}
                          </p>

                          {/* Starting Pricing indicators */}
                          <div className="pt-2 border-t border-stone-100">
                            <span className="text-xxs text-stone-400 uppercase font-mono block font-bold mb-0.5">Starting Midweek Rate:</span>
                            <span className="text-base font-bold text-emerald-900 font-serif">Rs. {pkg.weekdayPrice.toLocaleString()}</span>
                          </div>
                        </div>

                        <button
                          id={`btn-select-pkg-teaser-${pkg.id}`}
                          onClick={() => handleOpenBooking(pkg.id)}
                          className="w-full py-3.5 bg-emerald-950 hover:bg-emerald-900 text-[#fdfcf9] font-bold font-mono text-xs uppercase tracking-widest rounded-full mt-6 transition-all text-center cursor-pointer shadow-xs"
                        >
                          Select & Calculate
                        </button>
                      </div>
                    ))}
                  </div>

                </div>
              </section>

              {/* Karachi Customer Testimonials Review board */}
              <section className="py-20 bg-white border-t border-stone-200/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  
                  {/* Testimonial head title */}
                  <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                    <span className="text-xxs font-mono text-emerald-700 uppercase tracking-widest font-bold block mb-1">
                      Guest Sentiments
                    </span>
                    <h3 className="font-serif font-light text-3xl sm:text-5xl text-emerald-955 tracking-tight">
                      Reviewed by <span className="font-bold font-serif not-italic text-emerald-800">Karachi Families</span>
                    </h3>
                    <div className="w-16 h-1 bg-emerald-250 mx-auto rounded-full" />
                  </div>

                  {/* Review list */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((test) => (
                      <div
                        id={`testimonial-card-${test.id}`}
                        key={test.id}
                        className="p-7.5 bg-[#fdfcf9] border border-stone-200 rounded-[2rem] flex flex-col justify-between hover:border-emerald-250 transition-all duration-300"
                      >
                        <div className="space-y-4_5">
                          {/* Stars */}
                          <div className="flex items-center gap-1.5 mb-2">
                            {Array.from({ length: test.rating }).map((_, idx) => (
                              <Star key={idx} className="w-4.5 h-4.5 text-amber-500 fill-amber-500 stroke-none" />
                            ))}
                          </div>
                          
                          <Quote className="w-8 h-8 text-emerald-200 block mb-2" />

                          <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-serif italic">
                            &ldquo;{test.comment}&rdquo;
                          </p>
                        </div>

                        <div className="pt-4 border-t border-stone-150 mt-6 flex justify-between items-center text-xxs font-mono">
                          <div>
                            <span className="text-emerald-950 font-bold block leading-none">{test.name}</span>
                            <span className="text-stone-400 block mt-1">{test.eventType} stay</span>
                          </div>
                          <span className="text-emerald-850 font-bold">{test.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              </section>

              {/* Call to action at bottom */}
              <section className="py-24 bg-[#fdfcf9] relative overflow-hidden text-center border-t border-stone-200/50">
                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                  <h3 className="font-serif font-light text-2xl sm:text-4.5xl text-emerald-950 tracking-tight">
                    Ready to Guarantee Your <span className="font-bold not-italic font-serif text-emerald-800">Stay Slots?</span>
                  </h3>
                  <p className="text-stone-500 text-sm sm:text-base max-w-xl mx-auto font-normal">
                    Avoid weekend rushes! We are typically booked 2 weeks in advance. Click below to launch our easy pricing generator and submit an inquiry.
                  </p>
                  
                  <div className="flex justify-center pt-2">
                    <button
                      id="cta-home-bottom-book"
                      onClick={() => handleOpenBooking()}
                      className="px-8 py-4 bg-emerald-900 hover:bg-emerald-850 text-[#fdfcf9] font-mono font-bold text-xs uppercase tracking-widest rounded-full shadow-md shadow-emerald-950/20 cursor-pointer transition-all"
                    >
                      Configure Reservation Estimate
                    </button>
                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {/* AMENITIES TAB */}
          {currentTab === 'amenities' && (
            <motion.div
              key="amenities-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <AmenitiesTabs />
            </motion.div>
          )}

          {/* PACKAGES & BOOKING TAB */}
          {currentTab === 'packages' && (
            <motion.div
              key="packages-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="py-16 bg-[#fdfcf9] space-y-16"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Intro details */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-800 text-xxs font-mono uppercase tracking-widest font-bold mb-3 shadow-xxs">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Cost Calculator Suite</span>
                  </div>
                  <h2 className="font-serif font-light text-3xl sm:text-5xl text-emerald-955 tracking-tight">
                    Flexible Packages for a <span className="font-bold not-italic font-serif text-emerald-800">Perfect Family Stay</span>
                  </h2>
                  <div className="w-16 h-1 bg-emerald-250 mx-auto rounded-full" />
                  <p className="text-stone-550 text-sm max-w-2xl mx-auto leading-relaxed">
                    Choose from picnic hours, magical twilight stargazing, or 24-hour total solaces. Review our interactive pricing generator below to view custom dynamic receipts.
                  </p>
                </div>

                {/* Main Package Grid list */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {PACKAGES.map((pkg) => (
                    <div
                      id={`rates-pkg-card-${pkg.id}`}
                      key={pkg.id}
                      className="bg-white border border-stone-200/80 rounded-[2.5rem] p-8 flex flex-col justify-between hover:border-emerald-300 transition-all shadow-xs group duration-300"
                    >
                      <div className="space-y-6">
                        
                        {/* Header segment */}
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="px-3 py-1 bg-emerald-50 border border-emerald-150 text-emerald-800 text-xxs font-mono font-bold uppercase rounded-full mb-2 inline-block">
                              {pkg.duration}
                            </span>
                            <h3 className="font-serif font-bold text-xl text-emerald-950 leading-tight mt-1">
                              {pkg.name}
                            </h3>
                          </div>
                          <span className="text-xxs text-stone-400 font-mono font-bold">
                            Holds: {pkg.maxGuestsIncluded} guests
                          </span>
                        </div>

                        <p className="text-stone-500 text-xs sm:text-sm leading-relaxed font-sans pb-4 border-b border-stone-100">
                          {pkg.description}
                        </p>

                        {/* List items */}
                        <div className="space-y-3">
                          <span className="text-xxs font-mono text-emerald-805 uppercase tracking-widest block font-bold">
                            Package highlights:
                          </span>
                          <ul className="space-y-2.5 text-xs">
                            {pkg.features.map((feature, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-stone-600 font-sans">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Flat Pricing grid */}
                        <div className="pt-6 border-t border-stone-100 grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-xxs text-stone-400 font-bold uppercase font-mono block mb-1">Weekday Discount:</span>
                            <span className="text-base font-bold text-emerald-950 font-serif leading-none">Rs. {pkg.weekdayPrice.toLocaleString()}</span>
                          </div>
                          <div>
                            <span className="text-xxs text-stone-400 font-bold uppercase font-mono block mb-1">Weekend Standard:</span>
                            <span className="text-base font-bold text-emerald-850 font-serif leading-none">Rs. {pkg.weekendPrice.toLocaleString()}</span>
                          </div>
                        </div>

                      </div>

                      {/* Direct CTA */}
                      <button
                        id={`btn-rates-pkg-select-${pkg.id}`}
                        onClick={() => handleOpenBooking(pkg.id)}
                        className="w-full py-4 bg-emerald-950 text-[#fdfcf9] hover:bg-emerald-900 hover:text-white font-mono text-xs font-bold uppercase tracking-widest rounded-full mt-8 cursor-pointer transition-all shadow-sm"
                      >
                        Calculate Dynamic Quotation
                      </button>

                    </div>
                  ))}
                </div>

                {/* Interactive Dynamic Form Segment */}
                <div id="reservation-section" className="pt-24 mt-24 border-t border-stone-200/60">
                  <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
                    <span className="text-xxs font-mono text-emerald-700 uppercase tracking-widest font-bold block">
                      Secure Booking Gateway
                    </span>
                    <h3 className="font-serif font-light text-2xl sm:text-4.5xl text-emerald-950 tracking-tight">
                      Calculate Your Stay <span className="font-bold font-serif not-italic text-emerald-855">Cost Live</span>
                    </h3>
                    <p className="text-stone-500 text-xs sm:text-sm">
                      Check pricing factors dynamically. Use this secure client form to request and store your reservation directly inside the local supervisor simulator.
                    </p>
                  </div>

                  <BookingForm 
                    preselectedPackageId={selectedPackageId} 
                    onInquirySubmitted={triggerInquiryRefresh} 
                  />
                </div>

              </div>

            </motion.div>
          )}

          {/* GALLERY TAB */}
          {currentTab === 'gallery' && (
            <motion.div
              key="gallery-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <VisualGallery />
            </motion.div>
          )}

          {/* CONTACT & DIRECTIONS TAB */}
          {currentTab === 'contact' && (
            <motion.div
              key="contact-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <ContactSection />
            </motion.div>
          )}

          {/* ADMINISTRATIVE INBOX LOG BOARD */}
          {currentTab === 'inquiries' && (
            <motion.div
              key="inquiries-panel-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <InquiryInbox refreshTrigger={refreshTrigger} />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer Section */}
      <Footer setCurrentTab={setCurrentTab} />

    </div>
  );
}
