import { useState, useEffect } from 'react';
import { BookingInquiry } from '../types';
import { 
  CheckCircle, 
  XSquare, 
  Trash2, 
  Filter, 
  Mail, 
  Phone, 
  Calendar, 
  Users, 
  Clock,
  RefreshCcw,
  Sparkles,
  Search,
  Check,
  X,
  FileText
} from 'lucide-react';

interface InquiryInboxProps {
  refreshTrigger: number;
}

export default function InquiryInbox({ refreshTrigger }: InquiryInboxProps) {
  const [inquiries, setInquiries] = useState<BookingInquiry[]>([]);
  const [statusFilter, setStatusFilter] = useState<'All' | 'Pending' | 'Confirmed' | 'Declined'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Auto populate on empty
  const populateMockData = () => {
    const defaultData: BookingInquiry[] = [
      {
        id: 'INQ-482910',
        customerName: 'Imran Jamil',
        email: 'imran.j@techkarachi.org',
        phone: '+92 321 8294025',
        date: '2026-06-25',
        packageId: 'full-day',
        packageName: 'Complete 24-Hour Solace',
        guestCount: 35,
        additionalRequests: 'Corporate team building. Would love to request early check-in at 8:00 AM instead. Requires mini-stadium LED floodlights (+Rs. 8,000)',
        cateringRequested: true,
        estimatedTotal: 116500,
        status: 'Confirmed',
        createdAt: '2026-06-05T14:20:00.000Z'
      },
      {
        id: 'INQ-830219',
        customerName: 'Amna Shah',
        email: 'amna.shah@gmail.com',
        phone: '+92 333 1184910',
        date: '2026-07-04',
        packageId: 'day-picnic',
        packageName: 'Day Picnic Delight',
        guestCount: 20,
        additionalRequests: 'Family picnic and birthday celebrating. Need pool water slides cleaned perfectly.',
        cateringRequested: false,
        estimatedTotal: 45000,
        status: 'Pending',
        createdAt: '2026-06-06T05:10:00.000Z'
      }
    ];
    localStorage.setItem('mehran_inquiries', JSON.stringify(defaultData));
    setInquiries(defaultData);
  };

  // Load Inquiries
  const loadInquiries = () => {
    const raw = localStorage.getItem('mehran_inquiries');
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed) && parsed.length > 0) {
          setInquiries(parsed);
        } else {
          populateMockData();
        }
      } catch (err) {
        populateMockData();
      }
    } else {
      populateMockData();
    }
  };

  useEffect(() => {
    loadInquiries();
  }, [refreshTrigger]);

  // Action status triggers
  const updateStatus = (id: string, newStatus: 'Confirmed' | 'Declined') => {
    const updated = inquiries.map(inq => {
      if (inq.id === id) {
        return { ...inq, status: newStatus };
      }
      return inq;
    });
    setInquiries(updated);
    localStorage.setItem('mehran_inquiries', JSON.stringify(updated));
  };

  const deleteInquiry = (id: string) => {
    if (confirm('Are you sure you want to delete this booking inquiry record?')) {
      const remaining = inquiries.filter(inq => inq.id !== id);
      setInquiries(remaining);
      localStorage.setItem('mehran_inquiries', JSON.stringify(remaining));
    }
  };

  const filterInquiries = inquiries.filter(inq => {
    // 1. Status Filter
    if (statusFilter !== 'All' && inq.status !== statusFilter) {
      return false;
    }
    // 2. Search Text query
    if (searchQuery.trim()) {
      const s = searchQuery.toLowerCase();
      return (
        inq.customerName.toLowerCase().includes(s) ||
        inq.phone.includes(s) ||
        inq.packageName.toLowerCase().includes(s) ||
        inq.id.toLowerCase().includes(s)
      );
    }
    return true;
  });

  return (
    <section id="inquiry-board" className="py-16 bg-[#fdfcf9] text-stone-800 border-t border-stone-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner header title */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-800 text-xxs font-mono uppercase tracking-widest font-bold mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Interactive Simulator Suite</span>
            </div>
            <h2 className="font-serif font-light text-3xl sm:text-5xl text-emerald-950 tracking-tight">
              Inquiries <span className="font-bold font-serif not-italic text-emerald-800">Monitoring Board</span>
            </h2>
            <p className="text-stone-505 text-sm mt-1.5 leading-relaxed max-w-2xl">
              An interactive guest status supervisor synced inside browser storage. Confirm newly simulated reservations, evaluate pricing receipts, and supervise slot logs.
            </p>
          </div>

          <button
            id="admin-board-refresh"
            onClick={loadInquiries}
            className="px-5 py-2.5 bg-white hover:bg-emerald-50 border border-stone-200 rounded-full text-xs font-mono font-bold tracking-widest uppercase text-emerald-800 flex items-center gap-2 cursor-pointer transition-all active:scale-95 shadow-xs"
          >
            <RefreshCcw className="w-3.5 h-3.5 text-emerald-700" />
            <span>Reload Board</span>
          </button>
        </div>

        {/* Filters and Search Bar Container */}
        <div className="bg-white border border-stone-200 p-4 sm:p-6 rounded-[2rem] mb-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
          
          {/* Radio Status Filters */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <span className="text-xxs font-mono text-stone-400 uppercase tracking-widest mr-2 block font-bold">
              Filter Status:
            </span>
            {(['All', 'Pending', 'Confirmed', 'Declined'] as const).map((status) => (
              <button
                id={`status-filter-btn-${status}`}
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer border ${
                  statusFilter === status
                    ? 'bg-emerald-900 border-emerald-900 text-white shadow-xs'
                    : 'bg-[#fdfcf9] border-stone-200 text-stone-600 hover:bg-emerald-50 hover:text-emerald-900'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Text Input Search query */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-3.5 w-4 h-4 text-stone-400" />
            <input
              id="admin-search-inquiry"
              type="text"
              placeholder="Search by name, package..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#fdfcf9] border border-stone-200 text-stone-900 rounded-xl pl-9 pr-4 py-3 text-xs focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
            />
          </div>

        </div>

        {/* Inquiry Card list */}
        {filterInquiries.length === 0 ? (
          <div className="bg-white border border-dashed border-stone-200 rounded-[2rem] py-16 text-center text-stone-400 space-y-4 shadow-xs">
            <FileText className="w-12 h-12 text-stone-300 mx-auto" />
            <div className="space-y-1">
              <span className="text-sm font-semibold text-stone-700 block">No matching inquiries flagged</span>
              <p className="text-xs text-stone-500 max-w-md mx-auto">
                No record matches the filter &ldquo;{statusFilter}&rdquo;. Submit a reservation on the Booking tab to populate a custom query!
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filterInquiries.map((inq) => (
              <div
                id={`inquiry-card-${inq.id}`}
                key={inq.id}
                className="bg-white border border-stone-200/80 hover:border-emerald-300 p-6 sm:p-8 rounded-[2rem] flex flex-col justify-between transition-all shadow-xs hover:shadow-md hover:shadow-emerald-900/5"
              >
                {/* Upper row header */}
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div>
                    <span className="text-xxs font-mono text-stone-400 block mb-1">Inquiry Code ID: {inq.id}</span>
                    <h3 className="font-sans font-black text-lg text-emerald-950">{inq.customerName}</h3>
                  </div>
                  
                  {/* Status Badge */}
                  <span className={`px-3 py-1.5 rounded-full text-xxs font-mono font-bold uppercase border ${
                    inq.status === 'Confirmed' ? 'bg-emerald-50 border-emerald-150 text-emerald-800' :
                    inq.status === 'Declined' ? 'bg-red-50 border-red-150 text-red-750' :
                    'bg-amber-50 border-amber-150 text-amber-850 animate-pulse'
                  }`}>
                    {inq.status}
                  </span>
                </div>

                {/* Body details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-stone-600 py-3.5 border-y border-stone-100 my-4 leading-relaxed font-sans">
                  <div className="space-y-2.5">
                    <span className="flex items-center gap-2 text-stone-500">
                      <Calendar className="w-4 h-4 text-emerald-700/80" />
                      Slot Date: <strong className="text-emerald-950 font-mono font-bold">{inq.date}</strong>
                    </span>
                    <span className="flex items-center gap-2 text-stone-400">
                      <Users className="w-4 h-4 text-emerald-700/80 text-stone-500" />
                      Guest Limit: <strong className="text-emerald-950 font-bold">{inq.guestCount} Persons</strong>
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <span className="flex items-center gap-2 text-stone-500">
                      <Phone className="w-4 h-4 text-emerald-700/80" />
                      Phone: <a href={`tel:${inq.phone}`} className="text-emerald-900 hover:text-emerald-950 font-mono font-bold underline">{inq.phone}</a>
                    </span>
                    <span className="flex items-center gap-2 text-stone-400">
                      <Mail className="w-4 h-4 text-emerald-700/80 text-stone-500" />
                      Email: <span className="text-stone-600 truncate font-mono">{inq.email}</span>
                    </span>
                  </div>
                </div>

                {/* Special remarks segment */}
                <div className="bg-[#fdfcf9] p-4 rounded-2xl border border-stone-150 text-stone-600 text-xs leading-relaxed font-sans mb-6">
                  <div className="text-xxs font-mono text-emerald-700 uppercase tracking-widest font-bold mb-1.5">
                    Package Stay & Upgrades:
                  </div>
                  <p className="text-emerald-950 font-bold mb-1">
                    {inq.packageName} {inq.cateringRequested && <span className="text-[10px] bg-emerald-50 border border-emerald-150 text-emerald-800 px-2 py-0.5 rounded font-normal">Catering Opted</span>}
                  </p>
                  <p className="text-xs text-stone-500 leading-normal">
                    {inq.additionalRequests || 'No special requirements listed.'}
                  </p>
                </div>

                {/* Footer Quote Price & Confirmations and delete actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mt-auto border-t border-stone-100 pt-5">
                  <div>
                    <span className="text-xxs text-stone-400 uppercase font-mono block font-bold mb-0.5">Estimated Quote Balance:</span>
                    <span className="text-lg font-serif font-black text-emerald-900">Rs. {inq.estimatedTotal.toLocaleString()}</span>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-2 shrink-0">
                    {inq.status === 'Pending' && (
                      <>
                        <button
                          id={`btn-confirm-${inq.id}`}
                          onClick={() => updateStatus(inq.id, 'Confirmed')}
                          className="px-4 py-2 bg-emerald-900 hover:bg-emerald-850 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1 active:scale-95 cursor-pointer shadow-xs"
                        >
                          <Check className="w-3.5 h-3.5 text-emerald-355" />
                          <span>Confirm</span>
                        </button>
                        <button
                          id={`btn-decline-${inq.id}`}
                          onClick={() => updateStatus(inq.id, 'Declined')}
                          className="px-4 py-2 bg-white hover:bg-stone-50 border border-stone-200 text-stone-600 rounded-xl text-xs font-bold transition-all flex items-center gap-1 active:scale-95 cursor-pointer shadow-xs"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Decline</span>
                        </button>
                      </>
                    )}

                    {inq.status !== 'Pending' && (
                      <span className="text-stone-400 text-xxs font-mono italic mr-2 font-bold">
                        Synced with cloud
                      </span>
                    )}

                    <button
                      id={`btn-delete-${inq.id}`}
                      onClick={() => deleteInquiry(inq.id)}
                      className="p-2 bg-[#fdfcf9] border border-stone-200 hover:bg-red-50 hover:border-red-200 text-stone-400 hover:text-red-750 rounded-xl transition-colors cursor-pointer"
                      title="Delete Record"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
