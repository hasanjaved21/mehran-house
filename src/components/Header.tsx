import { useState } from 'react';
import { Menu, X, Landmark, Compass, Contact, CalendarDays, Images, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  openBookingWithPackage: (packageId?: string) => void;
}

export default function Header({ currentTab, setCurrentTab, openBookingWithPackage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Welcome', icon: Landmark },
    { id: 'amenities', label: 'Amenities', icon: Compass },
    { id: 'packages', label: 'Packages', icon: CalendarDays },
    { id: 'gallery', label: 'Gallery', icon: Images },
    { id: 'contact', label: 'Directions', icon: Contact },
    { id: 'inquiries', label: 'Inquiries Board', icon: MessageSquare },
  ];

  const handleTabChange = (tabId: string) => {
    setCurrentTab(tabId);
    setIsOpen(false);
  };

  return (
    <header id="main-header" className="sticky top-0 z-50 bg-[#fdfcf9]/90 backdrop-blur-md border-b border-stone-200/60 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Branding */}
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer" onClick={() => handleTabChange('home')}>
            <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-100 text-emerald-800 shadow-xs">
              <Landmark className="w-6 h-6" />
            </div>
            <div>
              <span className="font-serif font-black text-xl tracking-wide text-emerald-950 block">
                MEHRAN
              </span>
              <span className="text-xxs font-mono text-emerald-700 uppercase tracking-widest block -mt-1 font-bold">
                Farmhouse & Resort
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  id={`nav-item-${item.id}`}
                  key={item.id}
                  onClick={() => handleTabChange(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-emerald-900 text-[#fdfcf9] shadow-sm font-bold'
                      : 'text-stone-600 hover:text-emerald-900 hover:bg-emerald-50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Booking CTA */}
          <div className="hidden lg:block">
            <button
              id="cta-booking-desktop"
              onClick={() => {
                handleTabChange('packages');
                setTimeout(() => openBookingWithPackage(), 100);
              }}
              className="px-6 py-2.5 bg-emerald-900 hover:bg-emerald-850 text-white font-bold text-xs uppercase tracking-widest rounded-full shadow-md shadow-emerald-950/10 hover:shadow-lg transition-all active:scale-95 cursor-pointer"
            >
              Book Your Slot
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-emerald-950 hover:bg-emerald-50 focus:outline-none transition-all duration-200"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[#fdfcf9] border-b border-stone-200/60 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    id={`mobile-nav-item-${item.id}`}
                    key={item.id}
                    onClick={() => handleTabChange(item.id)}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-emerald-900 text-[#fdfcf9] font-bold shadow-xs'
                        : 'text-stone-600 hover:text-emerald-900 hover:bg-emerald-50'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-emerald-700/80" />
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 border-t border-stone-200/60">
                <button
                  id="cta-booking-mobile"
                  onClick={() => {
                    handleTabChange('packages');
                    setTimeout(() => openBookingWithPackage(), 100);
                  }}
                  className="w-full py-3 bg-emerald-900 hover:bg-emerald-850 text-white text-center font-bold text-sm rounded-full block transition-all shadow-md"
                >
                  Book Your Slot Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
