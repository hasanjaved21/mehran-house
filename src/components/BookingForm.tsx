import React, { useState, useEffect } from 'react';
import { PACKAGES } from '../data';
import { Package, BookingInquiry } from '../types';
import { 
  Calculator, 
  Sparkles, 
  CircleCheck, 
  Calendar, 
  Users, 
  Utensils, 
  Volume2, 
  Send,
  PhoneCall,
  FlameKindling
} from 'lucide-react';

interface BookingFormProps {
  preselectedPackageId?: string;
  onInquirySubmitted: () => void;
}

export default function BookingForm({ preselectedPackageId, onInquirySubmitted }: BookingFormProps) {
  // Available Packages
  const [selectedPackage, setSelectedPackage] = useState<Package>(PACKAGES[0]);
  
  // Date and details
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dateStr, setDateStr] = useState('');
  const [guestCount, setGuestCount] = useState(20);
  
  // Add-ons
  const [cateringRequested, setCateringRequested] = useState(false);
  const [floodlightsActive, setFloodlightsActive] = useState(false);
  const [soundSystemActive, setSoundSystemActive] = useState(false);
  const [additionalRequests, setAdditionalRequests] = useState('');
  
  // Totals calculations
  const [isWeekend, setIsWeekend] = useState(false);
  const [basePrice, setBasePrice] = useState(0);
  const [extraGuestCost, setExtraGuestCost] = useState(0);
  const [addonsCost, setAddonsCost] = useState(0);
  const [estimatedTotal, setEstimatedTotal] = useState(0);
  
  // UI Success/Error states
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Handle preselection
  useEffect(() => {
    if (preselectedPackageId) {
      const pkg = PACKAGES.find(p => p.id === preselectedPackageId);
      if (pkg) {
        setSelectedPackage(pkg);
      }
    }
  }, [preselectedPackageId]);

  // Dynamic calculations whenever inputs change
  useEffect(() => {
    if (!selectedPackage) return;

    // 1. Determine Weekday vs Weekend
    let weekend = false;
    if (dateStr) {
      const bookingDate = new Date(dateStr);
      const day = bookingDate.getDay(); // 0 is Sunday, 5 is Friday, 6 is Saturday
      // Traditional Karachi farmhouses mark Friday, Saturday, Sunday as Weekend rates.
      if (day === 5 || day === 6 || day === 0) {
        weekend = true;
      }
    }
    setIsWeekend(weekend);

    // 2. Base Price
    const base = weekend ? selectedPackage.weekendPrice : selectedPackage.weekdayPrice;
    setBasePrice(base);

    // 3. Extra guest fees
    let extraGuestsNum = 0;
    if (guestCount > selectedPackage.maxGuestsIncluded) {
      extraGuestsNum = guestCount - selectedPackage.maxGuestsIncluded;
    }
    const extraCost = extraGuestsNum * selectedPackage.pricePerExtraGuest;
    setExtraGuestCost(extraCost);

    // 4. Addons
    let addonsTotal = 0;
    if (cateringRequested) {
      // Catering Rs. 1,100 per guest
      addonsTotal += guestCount * 1100;
    }
    if (floodlightsActive) {
      addonsTotal += 8000;
    }
    if (soundSystemActive) {
      addonsTotal += 6000;
    }
    setAddonsCost(addonsTotal);

    // 5. Grand total
    setEstimatedTotal(base + extraCost + addonsTotal);
  }, [selectedPackage, dateStr, guestCount, cateringRequested, floodlightsActive, soundSystemActive]);

  // Form Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    // Validations
    if (!customerName.trim()) {
      setSubmitError('Please enter your name.');
      return;
    }
    if (!phone.trim()) {
      setSubmitError('Please provide a contact phone number.');
      return;
    }
    if (!dateStr) {
      setSubmitError('Please select a valid booking date.');
      return;
    }
    if (guestCount < 1) {
      setSubmitError('Guest count must be at least 1 person.');
      return;
    }

    // Prepare brand new inquiry object
    const newInquiry: BookingInquiry = {
      id: 'INQ-' + Math.floor(Math.random() * 900000 + 100000),
      customerName,
      email: email || 'No email provided',
      phone,
      date: dateStr,
      packageId: selectedPackage.id,
      packageName: selectedPackage.name,
      guestCount,
      additionalRequests: [
        additionalRequests,
        floodlightsActive ? 'Requires mini-stadium LED floodlights (+Rs. 8,000)' : '',
        soundSystemActive ? 'Requires DJ/Sound system (+Rs. 6,000)' : '',
      ].filter(Boolean).join('. '),
      cateringRequested,
      estimatedTotal,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    // Store inside LocalStorage array of inquiries
    const existingInquiriesStr = localStorage.getItem('mehran_inquiries');
    const existingInquiries: BookingInquiry[] = existingInquiriesStr 
      ? JSON.parse(existingInquiriesStr) 
      : [];
    
    existingInquiries.unshift(newInquiry);
    localStorage.setItem('mehran_inquiries', JSON.stringify(existingInquiries));

    // Reset Form
    setSubmitSuccess(true);
    setCustomerName('');
    setEmail('');
    setPhone('');
    setDateStr('');
    setGuestCount(20);
    setCateringRequested(false);
    setFloodlightsActive(false);
    setSoundSystemActive(false);
    setAdditionalRequests('');

    // Callback to let App refresh list
    onInquirySubmitted();

    // Scroll up inside form with shorttimeout
    setTimeout(() => {
      setSubmitSuccess(false);
    }, 8000);
  };

  return (
    <div className="bg-white border border-stone-200/60 rounded-[2.5rem] p-6 lg:p-10 shadow-xs overflow-hidden">
      
      {/* Intro Icon */}
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-100 text-emerald-800 shadow-xs">
          <Calculator className="w-5.5 h-5.5" />
        </div>
        <div>
          <h3 className="font-serif font-light text-xl text-emerald-950 md:text-2xl tracking-tight">
            Instant Cost <span className="font-bold not-italic font-serif text-emerald-800">Calculator</span>
          </h3>
          <p className="text-stone-500 text-xs sm:text-sm">
            Tinker with stay categories, dates, guest numbers, and VIP catering to generate instant rate reports!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Form controls: 7cols */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">
          
          {/* Action Success Alert Banner */}
          {submitSuccess && (
            <div className="p-5 bg-emerald-50 border border-emerald-250 rounded-2xl text-emerald-900 text-sm space-y-1">
              <span className="font-bold flex items-center gap-2 text-emerald-800">
                <CircleCheck className="w-5 h-5 shrink-0 text-emerald-600" />
                Inquiry Logged Successfully!
              </span>
              <p className="text-xs text-stone-600 leading-relaxed">
                Your calculations are recorded. Our resort reservation desk is reviewing slot availability and will ring you back via phone within 2 hours. Go to the <strong className="text-emerald-800 font-bold">Inquiries Board</strong> tab to watch your status live!
              </p>
            </div>
          )}

          {/* Action Error Alert Banner */}
          {submitError && (
            <div className="p-4 bg-red-50 border border-red-250 rounded-xl text-red-900 text-sm font-semibold">
              {submitError}
            </div>
          )}

          {/* Package Picker */}
          <div>
            <label className="block text-emerald-950 font-bold text-xs uppercase tracking-widest mb-3">
              1. Select Preferred stay slot
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PACKAGES.map((pkg) => (
                <button
                  id={`pkg-selector-${pkg.id}`}
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedPackage(pkg)}
                  className={`p-4 rounded-2xl text-left border transition-all flex flex-col justify-between cursor-pointer ${
                    selectedPackage.id === pkg.id
                      ? 'bg-emerald-50/80 border-emerald-600 text-emerald-950 shadow-xs ring-1 ring-emerald-600'
                      : 'bg-[#fdfcf9] border-stone-200 text-stone-500 hover:border-stone-300 hover:text-stone-800'
                  }`}
                >
                  <div>
                    <span className={`text-xxs font-mono font-bold block mb-1 ${selectedPackage.id === pkg.id ? 'text-emerald-700' : 'text-stone-400'}`}>
                      {pkg.duration}
                    </span>
                    <span className="text-xs font-sans font-bold block leading-tight">
                      {pkg.name}
                    </span>
                  </div>
                  <span className="text-xxs font-mono text-stone-400 mt-3 block">
                    Slot: {pkg.timeSlot}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Calendar Date Picker */}
            <div>
              <label className="block text-emerald-950 font-bold text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-700" />
                2. Specify Stay Date
              </label>
              <input
                id="booking-input-date"
                type="date"
                required
                value={dateStr}
                onChange={(e) => setDateStr(e.target.value)}
                className="w-full bg-[#fdfcf9] border border-stone-250 text-stone-900 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm"
              />
              <span className="text-xxs text-stone-500 font-mono mt-1.5 block">
                * Fri, Sat & Sun carry premium weekend rates
              </span>
            </div>

            {/* Guest Count Selector */}
            <div>
              <label className="block text-emerald-950 font-bold text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-700" />
                3. Total Guests Count ({guestCount})
              </label>
              <input
                id="booking-input-guests"
                type="range"
                min="5"
                max="100"
                step="5"
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-emerald-800 py-3"
              />
              <div className="flex justify-between items-center text-xxs font-mono text-stone-500 mt-1.5">
                <span>Min: 5</span>
                <span className="text-emerald-700 font-bold">Standard Cap: {selectedPackage.maxGuestsIncluded}</span>
                <span>Max: 100</span>
              </div>
            </div>

          </div>

          {/* Upgrades & Add-on Extras */}
          <div>
            <label className="block text-emerald-950 font-bold text-xs uppercase tracking-widest mb-3">
              4. Premium Party Upgrades (Optional)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Catering */}
              <button
                id="addon-catering"
                type="button"
                onClick={() => setCateringRequested(!cateringRequested)}
                className={`flex gap-3 items-center p-3.5 border rounded-xl transition-all text-left cursor-pointer ${
                  cateringRequested 
                    ? 'bg-emerald-50/80 border-emerald-600 text-emerald-950' 
                    : 'bg-[#fdfcf9] border-stone-250 text-stone-500 hover:text-stone-800 hover:border-stone-300'
                }`}
              >
                <Utensils className={`w-5 h-5 shrink-0 ${cateringRequested ? 'text-emerald-800' : 'text-stone-400'}`} />
                <div>
                  <span className="text-xs font-semibold block text-emerald-950">Full Catering Setup</span>
                  <span className="text-xxs font-mono text-emerald-700 block font-bold">Rs. 1,100 / guest</span>
                </div>
              </button>

              {/* Floodlights */}
              <button
                id="addon-floodlights"
                type="button"
                onClick={() => setFloodlightsActive(!floodlightsActive)}
                className={`flex gap-3 items-center p-3.5 border rounded-xl transition-all text-left cursor-pointer ${
                  floodlightsActive 
                    ? 'bg-emerald-50/80 border-emerald-600 text-emerald-950' 
                    : 'bg-[#fdfcf9] border-stone-250 text-stone-500 hover:text-stone-800 hover:border-stone-300'
                }`}
              >
                <FlameKindling className={`w-5 h-5 shrink-0 ${floodlightsActive ? 'text-emerald-800' : 'text-stone-400'}`} />
                <div>
                  <span className="text-xs font-semibold block text-emerald-950">LED Floodlights</span>
                  <span className="text-xxs font-mono text-emerald-700 block font-bold">Rs. 8,000 flat</span>
                </div>
              </button>

              {/* DJ Sound System */}
              <button
                id="addon-sounds"
                type="button"
                onClick={() => setSoundSystemActive(!soundSystemActive)}
                className={`flex gap-3 items-center p-3.5 border rounded-xl transition-all text-left cursor-pointer ${
                  soundSystemActive 
                    ? 'bg-emerald-50/80 border-emerald-600 text-emerald-950' 
                    : 'bg-[#fdfcf9] border-stone-250 text-stone-500 hover:text-stone-800 hover:border-stone-300'
                }`}
              >
                <Volume2 className={`w-5 h-5 shrink-0 ${soundSystemActive ? 'text-emerald-800' : 'text-stone-400'}`} />
                <div>
                  <span className="text-xs font-semibold block text-emerald-950">Pro Sound System</span>
                  <span className="text-xxs font-mono text-emerald-700 block font-bold">Rs. 6,000 flat</span>
                </div>
              </button>
            </div>
          </div>

          {/* Customer Credentials */}
          <div className="space-y-4 pt-4 border-t border-stone-200/80 font-sans">
            <label className="block text-emerald-950 font-bold text-xs uppercase tracking-widest mb-1">
              5. Guest Personal Credentials
            </label>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input
                  id="booking-input-name"
                  type="text"
                  required
                  placeholder="Full Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-[#fdfcf9] border border-stone-250 text-stone-900 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm"
                />
              </div>

              <div>
                <input
                  id="booking-input-phone"
                  type="tel"
                  required
                  placeholder="Mobile (e.g. +92 300 1234567)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#fdfcf9] border border-stone-250 text-stone-900 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm"
                />
              </div>
            </div>

            <div>
              <input
                id="booking-input-email"
                type="email"
                placeholder="Email Address (Optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#fdfcf9] border border-stone-250 text-stone-900 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm"
              />
            </div>

            <div>
              <textarea
                id="booking-input-requests"
                rows={3}
                placeholder="List special accommodations (e.g. customized sound setups, kids swimming floats, specific generator timing, corporate brand banner setup space)..."
                value={additionalRequests}
                onChange={(e) => setAdditionalRequests(e.target.value)}
                className="w-full bg-[#fdfcf9] border border-stone-250 text-stone-900 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm"
              />
            </div>
          </div>

          <button
            id="booking-submit-btn"
            type="submit"
            className="w-full py-4 bg-emerald-900 hover:bg-emerald-850 text-[#fdfcf9] font-bold text-xs uppercase tracking-widest rounded-full shadow-md shadow-emerald-950/20 hover:shadow-lg transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4 text-emerald-300" />
            <span>Submit Booking Request</span>
          </button>

        </form>

        {/* Right Receipt / Cost Statement Table: 5cols */}
        <div className="lg:col-span-5 bg-emerald-900 text-emerald-50 rounded-[2rem] p-8 flex flex-col justify-between shadow-md relative overflow-hidden">
          {/* Subtle noise/gradient overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(52,211,153,0.1),transparent)] pointer-events-none" />
          
          <div className="relative z-10">
            <span className="text-xxs font-mono text-emerald-300 uppercase tracking-widest block mb-1 font-bold">
              Stay Quotation Panel
            </span>
            <h4 className="font-serif font-light text-xl text-white mb-6 italic">
              Estimate Receipt Statement
            </h4>

            {/* Receipt Entries */}
            <div className="space-y-4.5 text-xs sm:text-sm">
              
              {/* Package base rates */}
              <div className="flex justify-between items-center text-emerald-100/90">
                <span>Base ({selectedPackage.name}):</span>
                <span className="text-[#fdfcf9] font-mono font-bold">
                  Rs. {isWeekend ? selectedPackage.weekendPrice.toLocaleString() : selectedPackage.weekdayPrice.toLocaleString()}
                </span>
              </div>

              {/* Timing detail */}
              <div className="flex justify-between items-center text-emerald-250 text-xs mt-0.5 border-b border-emerald-800 pb-4">
                <span>Rate Schedule Mode:</span>
                <span className="text-emerald-300 font-mono font-bold uppercase text-xxs tracking-wider">
                  {isWeekend ? 'Weekend Slot Rate' : 'Midweek Discount Rate'}
                </span>
              </div>

              {/* Extra Guests */}
              <div className="flex justify-between items-center text-emerald-100/90 pt-1">
                <span className="flex flex-col">
                  <span>Extra Guest Surcharges:</span>
                  <span className="text-xxs text-emerald-300 font-medium">
                    {guestCount > selectedPackage.maxGuestsIncluded 
                      ? `${guestCount - selectedPackage.maxGuestsIncluded} guests over standard cap (+Rs. ${selectedPackage.pricePerExtraGuest.toLocaleString()} each)`
                      : 'None (Within standard capacity)'}
                  </span>
                </span>
                <span className="text-[#fdfcf9] font-mono font-bold">
                  Rs. {extraGuestCost.toLocaleString()}
                </span>
              </div>

              {/* Upgrades breakdown */}
              {addonsCost > 0 && (
                <div className="border-t border-emerald-800 pt-4 space-y-2.5 text-xs">
                  <span className="text-emerald-300 font-mono block uppercase tracking-wide font-bold">Included Upgrades Details:</span>
                  {cateringRequested && (
                    <div className="flex justify-between text-emerald-100/95">
                      <span>Catering Dinner Setup ({guestCount} pers):</span>
                      <span className="font-mono text-[#fdfcf9] font-bold">Rs. {(guestCount * 1100).toLocaleString()}</span>
                    </div>
                  )}
                  {floodlightsActive && (
                    <div className="flex justify-between text-emerald-100/95">
                      <span>Mini Cricket Ground Floodlights:</span>
                      <span className="font-mono text-[#fdfcf9] font-bold">Rs. 8,005</span>
                    </div>
                  )}
                  {soundSystemActive && (
                    <div className="flex justify-between text-emerald-100/95">
                      <span>Pro Double DJ Sound System:</span>
                      <span className="font-mono text-[#fdfcf9] font-bold">Rs. 6,000</span>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>

          {/* Grand total segment */}
          <div className="border-t border-emerald-800 pt-6 mt-8 space-y-4 relative z-10">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-xxs text-emerald-300 uppercase font-mono block mb-1 font-bold">Estimated Grand Total:</span>
                <span className="text-3xl font-serif font-bold text-white shadow-xs">
                  Rs. {estimatedTotal.toLocaleString()}
                </span>
              </div>
              <span className="text-xxs font-mono text-emerald-300 font-bold">PKR Currency</span>
            </div>

            <div className="p-4 bg-emerald-950/50 rounded-2xl border border-emerald-800 text-xxs text-emerald-200 leading-relaxed font-mono flex items-start gap-2.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300 shrink-0 mt-0.5" />
              <span>
                Standard booking confirm security deposit of Rs. 15,000 is required upon date lock. Remaining final invoice is payable upon resort check-in.
              </span>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <span className="text-xxs text-emerald-200 block text-center font-bold uppercase tracking-wider">
                Require custom corporate package quote?
              </span>
              <a
                href="tel:+923001234567"
                className="py-3 border border-emerald-300/30 bg-emerald-850 hover:bg-[#fdfcf9] hover:text-emerald-950 text-[#fdfcf9] text-xs font-bold font-mono uppercase tracking-widest text-center rounded-full flex items-center justify-center gap-2 group transition-all cursor-pointer shadow-sm"
              >
                <PhoneCall className="w-3.5 h-3.5 animate-bounce-slow" />
                <span>Call Desk Support</span>
              </a>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
