import React, { useState, useEffect } from "react";
import { 
  Shield, 
  Plus, 
  Trash2, 
  Edit, 
  Check, 
  X, 
  LogOut, 
  MapPin, 
  TrendingUp, 
  Users, 
  Home, 
  Calendar, 
  DollarSign, 
  Award, 
  AlertCircle, 
  Settings, 
  Compass, 
  Briefcase,
  ToggleLeft,
  ToggleRight,
  UserCheck,
  Building
} from "lucide-react";
import { EcoStay, LocalGuide, EcoBooking } from "./types";

export default function AdminApp() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem("sylhetgo_admin_logged_in") === "true";
  });
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");

  // Navigation state
  const [activeTab, setActiveTab] = useState<"dashboard" | "bookings" | "stays" | "guides">("dashboard");

  // Local storage state
  const [bookings, setBookings] = useState<EcoBooking[]>([]);
  const [stays, setStays] = useState<EcoStay[]>([]);
  const [guides, setGuides] = useState<LocalGuide[]>([]);

  // Modal / Form States
  const [showStayModal, setShowStayModal] = useState(false);
  const [editingStay, setEditingStay] = useState<EcoStay | null>(null);
  const [stayFormData, setStayFormData] = useState({
    title: "",
    category: "Luxury Eco-Resort",
    location: "Sreemangal, Sylhet",
    price: 3500,
    rating: 4.8,
    badge: "Eco-Certified",
    image: "https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=600&q=80",
    description: "",
    features: "Solar Power, Organic Dining, Rainwater Harvesting",
    ecoScore: 92,
    available: true
  });

  const [showGuideModal, setShowGuideModal] = useState(false);
  const [editingGuide, setEditingGuide] = useState<LocalGuide | null>(null);
  const [guideFormData, setGuideFormData] = useState({
    name: "",
    category: "Swamp Specialist",
    location: "Ratargul, Sylhet",
    price: 1500,
    rating: 4.9,
    badge: "Certified Naturalist",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    languages: "Bangla, English",
    experienceYears: 5,
    description: "",
    available: true
  });

  // Load and sync data from LocalStorage
  const loadLocalStorageData = () => {
    const localBookings = localStorage.getItem("sylhetgo_bookings");
    const localStays = localStorage.getItem("sylhetgo_stays");
    const localGuides = localStorage.getItem("sylhetgo_guides");

    if (localBookings) {
      try {
        setBookings(JSON.parse(localBookings));
      } catch (e) {
        console.error(e);
      }
    }
    if (localStays) {
      try {
        setStays(JSON.parse(localStays));
      } catch (e) {
        console.error(e);
      }
    }
    if (localGuides) {
      try {
        setGuides(JSON.parse(localGuides));
      } catch (e) {
        console.error(e);
      }
    }
  };

  useEffect(() => {
    loadLocalStorageData();

    // Listen to changes in other tabs
    const handleStorage = (e: StorageEvent) => {
      if (
        e.key === "sylhetgo_bookings" || 
        e.key === "sylhetgo_stays" || 
        e.key === "sylhetgo_guides"
      ) {
        loadLocalStorageData();
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // Update Helper
  const updateBookingsInStorage = (updated: EcoBooking[]) => {
    setBookings(updated);
    localStorage.setItem("sylhetgo_bookings", JSON.stringify(updated));
    // Dispatch local storage event for current tab to sync instantly
    window.dispatchEvent(new Event("storage"));
  };

  const updateStaysInStorage = (updated: EcoStay[]) => {
    setStays(updated);
    localStorage.setItem("sylhetgo_stays", JSON.stringify(updated));
    window.dispatchEvent(new Event("storage"));
  };

  const updateGuidesInStorage = (updated: LocalGuide[]) => {
    setGuides(updated);
    localStorage.setItem("sylhetgo_guides", JSON.stringify(updated));
    window.dispatchEvent(new Event("storage"));
  };

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const correctPassword = localStorage.getItem("sylhetgo_admin_password") || "Sylhetgo@2026";
    if (passwordInput === correctPassword) {
      setIsAuthenticated(true);
      sessionStorage.setItem("sylhetgo_admin_logged_in", "true");
      setLoginError("");
    } else {
      setLoginError("Incorrect administrative password. Access denied.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("sylhetgo_admin_logged_in");
    setPasswordInput("");
  };

  // BOOKING OPERATIONS
  const handleApproveBooking = (bookingId: string) => {
    const updated = bookings.map(b => b.id === bookingId ? { ...b, status: "Approved" as const } : b);
    updateBookingsInStorage(updated);
  };

  const handleCancelBooking = (bookingId: string) => {
    const updated = bookings.map(b => b.id === bookingId ? { ...b, status: "Rejected" as const } : b);
    updateBookingsInStorage(updated);
  };

  const handleDeleteBooking = (bookingId: string) => {
    if (confirm("Are you sure you want to permanently delete this booking record?")) {
      const updated = bookings.filter(b => b.id !== bookingId);
      updateBookingsInStorage(updated);
    }
  };

  // STAY CRUD OPERATIONS
  const handleOpenAddStay = () => {
    setEditingStay(null);
    setStayFormData({
      title: "",
      category: "Luxury Eco-Resort",
      location: "Sreemangal, Sylhet",
      price: 3500,
      rating: 4.8,
      badge: "Eco-Certified",
      image: "https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=600&q=80",
      description: "",
      features: "Solar Power, Organic Dining, Rainwater Harvesting",
      ecoScore: 92,
      available: true
    });
    setShowStayModal(true);
  };

  const handleOpenEditStay = (stay: EcoStay) => {
    setEditingStay(stay);
    setStayFormData({
      title: stay.title,
      category: stay.category,
      location: stay.location,
      price: stay.price,
      rating: stay.rating || 4.8,
      badge: stay.badge || "Eco-Certified",
      image: stay.image,
      description: stay.description || "",
      features: stay.features ? stay.features.join(", ") : "Solar Power, Eco-toilet",
      ecoScore: stay.ecoScore || 90,
      available: stay.available
    });
    setShowStayModal(true);
  };

  const handleSaveStay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stayFormData.title.trim()) {
      alert("Title is required");
      return;
    }

    const featureList = stayFormData.features
      .split(",")
      .map(f => f.trim())
      .filter(f => f.length > 0);

    if (editingStay) {
      // Edit mode
      const updated = stays.map(s => s.id === editingStay.id ? {
        ...s,
        title: stayFormData.title,
        category: stayFormData.category,
        location: stayFormData.location,
        price: Number(stayFormData.price),
        rating: Number(stayFormData.rating),
        badge: stayFormData.badge,
        image: stayFormData.image,
        description: stayFormData.description,
        features: featureList,
        ecoScore: Number(stayFormData.ecoScore),
        available: stayFormData.available
      } : s);
      updateStaysInStorage(updated);
    } else {
      // Create mode
      const newStay: EcoStay = {
        id: "stay-" + Math.floor(1000 + Math.random() * 9000),
        title: stayFormData.title,
        category: stayFormData.category,
        location: stayFormData.location,
        price: Number(stayFormData.price),
        rating: Number(stayFormData.rating),
        badge: stayFormData.badge,
        image: stayFormData.image,
        description: stayFormData.description,
        features: featureList,
        ecoScore: Number(stayFormData.ecoScore),
        available: stayFormData.available
      };
      updateStaysInStorage([...stays, newStay]);
    }

    setShowStayModal(false);
  };

  const handleDeleteStay = (stayId: string) => {
    if (confirm("Are you sure you want to delete this eco-lodge listing?")) {
      const updated = stays.filter(s => s.id !== stayId);
      updateStaysInStorage(updated);
    }
  };

  const handleToggleStayAvailability = (stayId: string) => {
    const updated = stays.map(s => s.id === stayId ? { ...s, available: !s.available } : s);
    updateStaysInStorage(updated);
  };


  // GUIDE CRUD OPERATIONS
  const handleOpenAddGuide = () => {
    setEditingGuide(null);
    setGuideFormData({
      name: "",
      category: "Swamp Specialist",
      location: "Ratargul, Sylhet",
      price: 1500,
      rating: 4.9,
      badge: "Certified Naturalist",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      languages: "Bangla, English",
      experienceYears: 5,
      description: "",
      available: true
    });
    setShowGuideModal(true);
  };

  const handleOpenEditGuide = (guide: LocalGuide) => {
    setEditingGuide(guide);
    setGuideFormData({
      name: guide.name,
      category: guide.category,
      location: guide.location,
      price: guide.price,
      rating: guide.rating || 4.9,
      badge: guide.badge || "Certified Naturalist",
      image: guide.image,
      languages: guide.languages ? guide.languages.join(", ") : "Bangla, English",
      experienceYears: guide.experienceYears || 3,
      description: guide.description || "",
      available: guide.available
    });
    setShowGuideModal(true);
  };

  const handleSaveGuide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guideFormData.name.trim()) {
      alert("Guide name is required");
      return;
    }

    const languageList = guideFormData.languages
      .split(",")
      .map(l => l.trim())
      .filter(l => l.length > 0);

    if (editingGuide) {
      const updated = guides.map(g => g.id === editingGuide.id ? {
        ...g,
        name: guideFormData.name,
        category: guideFormData.category,
        location: guideFormData.location,
        price: Number(guideFormData.price),
        rating: Number(guideFormData.rating),
        badge: guideFormData.badge,
        image: guideFormData.image,
        languages: languageList,
        experienceYears: Number(guideFormData.experienceYears),
        description: guideFormData.description,
        available: guideFormData.available
      } : g);
      updateGuidesInStorage(updated);
    } else {
      const newGuide: LocalGuide = {
        id: "guide-" + Math.floor(1000 + Math.random() * 9000),
        name: guideFormData.name,
        category: guideFormData.category,
        location: guideFormData.location,
        price: Number(guideFormData.price),
        rating: Number(guideFormData.rating),
        badge: guideFormData.badge,
        image: guideFormData.image,
        languages: languageList,
        experienceYears: Number(guideFormData.experienceYears),
        description: guideFormData.description,
        available: guideFormData.available
      };
      updateGuidesInStorage([...guides, newGuide]);
    }

    setShowGuideModal(false);
  };

  const handleDeleteGuide = (guideId: string) => {
    if (confirm("Are you sure you want to delete this guide profile?")) {
      const updated = guides.filter(g => g.id !== guideId);
      updateGuidesInStorage(updated);
    }
  };

  const handleToggleGuideAvailability = (guideId: string) => {
    const updated = guides.map(g => g.id === guideId ? { ...g, available: !g.available } : g);
    updateGuidesInStorage(updated);
  };

  // Dashboard Stats
  const approvedBookings = bookings.filter(b => b.status === "Approved");
  const pendingBookings = bookings.filter(b => b.status === "Pending");
  const totalRevenue = approvedBookings.reduce((sum, b) => sum + (b.userBudget || 0), 0);
  const activeLodgesCount = stays.length;
  const activeGuidesCount = guides.length;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Abstract Background Accents */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 backdrop-blur-md rounded-3xl p-8 shadow-2xl relative z-10 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 bg-emerald-950 border border-emerald-500/30 text-emerald-400 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
              <Shield className="w-7 h-7" />
            </div>
            <h2 className="font-sans font-black text-2xl text-slate-100 tracking-tight">
              SylhetGo Enterprise Console
            </h2>
            <p className="text-sm text-slate-400">
              Administrative interface for real-time inventory adjustments and booking terminal management.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5 font-mono tracking-wider">
                Console Security Password
              </label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter password..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:bg-slate-950 text-center font-mono text-slate-200"
                autoFocus
              />
              <p className="text-[10px] text-slate-500 mt-1.5 text-center font-mono">
                Default credentials configured in system profile
              </p>
            </div>

            {loginError && (
              <div className="bg-rose-950/50 border border-rose-900 text-rose-300 text-xs font-semibold px-4 py-3 rounded-xl text-center">
                ⚠️ {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold shadow-lg transition-all transform active:scale-95 font-sans"
            >
              Sign In to Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans">
      
      {/* 1. SIDEBAR */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-emerald-950 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-extrabold text-sm text-slate-100 tracking-tight">SylhetGo</h1>
              <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">Enterprise App</p>
            </div>
          </div>

          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === "dashboard"
                  ? "bg-emerald-600/10 text-emerald-400 border border-emerald-500/20"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-100 border border-transparent"
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Performance Hub</span>
            </button>

            <button
              onClick={() => setActiveTab("bookings")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === "bookings"
                  ? "bg-emerald-600/10 text-emerald-400 border border-emerald-500/20"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-100 border border-transparent"
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Bookings Terminal</span>
              {pendingBookings.length > 0 && (
                <span className="ml-auto bg-amber-500 text-slate-950 text-[10px] font-mono font-black px-1.5 py-0.5 rounded-full animate-pulse">
                  {pendingBookings.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab("stays")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === "stays"
                  ? "bg-emerald-600/10 text-emerald-400 border border-emerald-500/20"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-100 border border-transparent"
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Lodges Inventory</span>
            </button>

            <button
              onClick={() => setActiveTab("guides")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === "guides"
                  ? "bg-emerald-600/10 text-emerald-400 border border-emerald-500/20"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-100 border border-transparent"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Guides Directory</span>
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-950/50 rounded-xl p-3 border border-slate-800/50 mb-3 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold font-mono">
              AD
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-200">Admin Staff</p>
              <p className="text-[9px] text-slate-500 font-mono">Database Master</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-rose-950/30 hover:text-rose-400 text-slate-400 transition-all border border-transparent hover:border-rose-900/40"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out Control</span>
          </button>
        </div>
      </aside>

      {/* 2. MAIN WORKSPACE AREA */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-950 overflow-y-auto">
        
        {/* Header bar */}
        <header className="h-16 border-b border-slate-800 px-8 flex items-center justify-between shrink-0 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 text-xs font-mono">WORKSPACE</span>
            <span className="text-slate-400 text-xs">/</span>
            <span className="text-slate-200 text-xs font-bold font-mono uppercase tracking-wider">{activeTab}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold font-mono bg-emerald-950 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              LIVE LOCALSTORAGE LINKED
            </span>
          </div>
        </header>

        {/* Dynamic page tab rendering */}
        <div className="p-8 flex-1 space-y-8">
          
          {/* TAB A: PERFORMANCE DASHBOARD */}
          {activeTab === "dashboard" && (
            <div className="space-y-8 animate-fade-in">
              {/* Top Banner */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-slate-100 tracking-tight">System Health & Live Metrics</h2>
                  <p className="text-xs text-slate-400">
                    Your portal handles transactions, updates lodges, and tracks guides. Changes sync in real-time.
                  </p>
                </div>
                <button 
                  onClick={loadLocalStorageData} 
                  className="bg-slate-800 hover:bg-slate-700 text-slate-100 px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-700/50 transition-colors"
                >
                  Force Sync Now
                </button>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-bold">Total Sales (Approved)</p>
                    <p className="text-2xl font-extrabold text-slate-100 font-mono">৳{totalRevenue.toLocaleString()}</p>
                    <p className="text-[9px] text-emerald-400 flex items-center gap-0.5">
                      <TrendingUp className="w-3 h-3" />
                      <span>Eco-Certified earnings</span>
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400">
                    <DollarSign className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-bold">Inventory Lodges</p>
                    <p className="text-2xl font-extrabold text-slate-100 font-mono">{activeLodgesCount}</p>
                    <p className="text-[9px] text-slate-400">Listed properties</p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center text-teal-400">
                    <Building className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-bold">Pending Terminal</p>
                    <p className="text-2xl font-extrabold text-slate-100 font-mono">{pendingBookings.length}</p>
                    <p className="text-[9px] text-amber-400 font-medium">Requires staff review</p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center text-amber-400">
                    <Calendar className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-bold">Naturalist Guides</p>
                    <p className="text-2xl font-extrabold text-slate-100 font-mono">{activeGuidesCount}</p>
                    <p className="text-[9px] text-slate-400">Registered experts</p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center text-indigo-400">
                    <UserCheck className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Recent Activity / Alert Notice */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Bookings Overview */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-slate-200">Pending Approvals</h3>
                    <button 
                      onClick={() => setActiveTab("bookings")} 
                      className="text-xs text-emerald-400 hover:underline"
                    >
                      View Terminal
                    </button>
                  </div>

                  {pendingBookings.length === 0 ? (
                    <div className="text-center py-8 text-slate-500 text-xs">
                      No pending bookings to approve. All up to date!
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {pendingBookings.slice(0, 4).map((b) => (
                        <div key={b.id} className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl flex items-center justify-between text-xs">
                          <div>
                            <p className="font-bold text-slate-200">{b.customerName}</p>
                            <p className="text-[10px] text-slate-400">{b.serviceType}: {b.itemName}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-slate-400 font-bold">{b.userDates}</span>
                            <button
                              onClick={() => handleApproveBooking(b.id)}
                              className="bg-emerald-500 text-slate-950 p-1 rounded-lg hover:bg-emerald-400"
                              title="Approve Booking"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* DB Config / Backup info */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-bold text-sm text-slate-200">Cross-Project Synchronization Engine</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      This Admin Console directly operates on the primary ecosystem keys: <code className="text-emerald-400 bg-slate-950 px-1 py-0.5 rounded font-mono">sylhetgo_stays</code>, <code className="text-emerald-400 bg-slate-950 px-1 py-0.5 rounded font-mono">sylhetgo_guides</code>, and <code className="text-emerald-400 bg-slate-950 px-1 py-0.5 rounded font-mono">sylhetgo_bookings</code>.
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      When rates are updated, properties deleted, or new guides verified here, they sync seamlessly with the user-facing booking portal.
                    </p>
                  </div>
                  <div className="bg-slate-950 border border-slate-800/80 p-3 rounded-xl flex items-center gap-3 text-xs text-slate-400">
                    <AlertCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span>Any modifications take effect instantly on the client screen.</span>
                  </div>
                </div>

              </div>
            </div>
          )}


          {/* TAB B: BOOKINGS MANAGEMENT TERMINAL */}
          {activeTab === "bookings" && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-100 tracking-tight">Active Bookings Pipeline</h2>
                  <p className="text-xs text-slate-400">Validate, authorize, or decline client bookings for ecological resorts and boat transport.</p>
                </div>
                <span className="text-xs font-mono text-slate-400 font-bold bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                  Total Records: {bookings.length}
                </span>
              </div>

              {bookings.length === 0 ? (
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-16 text-center space-y-4">
                  <p className="text-slate-400 text-sm">No client booking records have been registered yet.</p>
                  <p className="text-xs text-slate-500">Go to the Client Travel Portal, select an eco-resort or guide, and complete a trial booking form to generate data.</p>
                </div>
              ) : (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-950/80 border-b border-slate-800 text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                          <th className="py-4 px-5">Booking ID</th>
                          <th className="py-4 px-5">Customer Name</th>
                          <th className="py-4 px-5">Target Service</th>
                          <th className="py-4 px-5">Date / Cost</th>
                          <th className="py-4 px-5">Status</th>
                          <th className="py-4 px-5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 text-xs">
                        {bookings.map((b) => (
                          <tr key={b.id} className="hover:bg-slate-850/40 transition-colors">
                            <td className="py-4 px-5 font-mono text-slate-400 font-bold">#{b.id}</td>
                            <td className="py-4 px-5">
                              <div className="font-bold text-slate-100">{b.customerName || "Eco-Visitor"}</div>
                              <div className="text-[10px] text-slate-400">{b.customerEmail || b.customerPhone || "No contact info"}</div>
                            </td>
                            <td className="py-4 px-5">
                              <span className={`inline-block text-[10px] font-mono px-2 py-0.5 rounded-md font-bold mr-2 ${
                                b.serviceType === "Stay" ? "bg-purple-950 text-purple-300 border border-purple-900/30" :
                                b.serviceType === "Transport" ? "bg-amber-950 text-amber-300 border border-amber-900/30" :
                                "bg-teal-950 text-teal-300 border border-teal-900/30"
                              }`}>
                                {b.serviceType}
                              </span>
                              <span className="font-semibold text-slate-200">{b.itemName}</span>
                            </td>
                            <td className="py-4 px-5">
                              <div className="font-mono text-slate-300">{b.userDates}</div>
                              <div className="text-[10px] text-slate-400 font-mono font-semibold">৳{b.userBudget?.toLocaleString()} BDT</div>
                            </td>
                            <td className="py-4 px-5">
                              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold font-mono ${
                                b.status === "Approved" ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" :
                                b.status === "Rejected" ? "bg-rose-950 text-rose-400 border border-rose-900/30" :
                                "bg-amber-950 text-amber-400 border border-amber-900/30 animate-pulse"
                              }`}>
                                <span className={`w-1 h-1 rounded-full ${
                                  b.status === "Approved" ? "bg-emerald-400" :
                                  b.status === "Rejected" ? "bg-rose-400" : "bg-amber-400"
                                }`}></span>
                                {b.status}
                              </span>
                            </td>
                            <td className="py-4 px-5 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                {b.status === "Pending" && (
                                  <>
                                    <button
                                      onClick={() => handleApproveBooking(b.id)}
                                      className="p-1.5 bg-emerald-950 text-emerald-400 hover:bg-emerald-900 border border-emerald-800 rounded-lg transition-colors"
                                      title="Approve Booking"
                                    >
                                      <Check className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleCancelBooking(b.id)}
                                      className="p-1.5 bg-rose-950 text-rose-400 hover:bg-rose-900 border border-rose-800 rounded-lg transition-colors"
                                      title="Decline Booking"
                                    >
                                      <X className="w-3.5 h-3.5" />
                                    </button>
                                  </>
                                )}
                                <button
                                  onClick={() => handleDeleteBooking(b.id)}
                                  className="p-1.5 bg-slate-800 text-slate-400 hover:bg-rose-950 hover:text-rose-400 border border-slate-700 hover:border-rose-900/50 rounded-lg transition-colors"
                                  title="Delete Record"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}


          {/* TAB C: STAYS LIVE CRUD */}
          {activeTab === "stays" && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-100 tracking-tight">Eco-Lodges & Resorts Inventory</h2>
                  <p className="text-xs text-slate-400">Directly perform CRUD edits on stay listings shown in the customer stays catalog.</p>
                </div>
                <button
                  onClick={handleOpenAddStay}
                  className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-sans text-xs font-bold px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Lodge</span>
                </button>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-950/80 border-b border-slate-800 text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                        <th className="py-4 px-5">Image</th>
                        <th className="py-4 px-5">Title & Location</th>
                        <th className="py-4 px-5">Price (BDT)</th>
                        <th className="py-4 px-5">Eco Score</th>
                        <th className="py-4 px-5">State</th>
                        <th className="py-4 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-xs">
                      {stays.map((s) => (
                        <tr key={s.id} className="hover:bg-slate-850/40 transition-colors">
                          <td className="py-4 px-5 shrink-0">
                            <img 
                              src={s.image} 
                              alt={s.title} 
                              className="w-12 h-9 object-cover rounded-md border border-slate-800"
                              referrerPolicy="no-referrer"
                            />
                          </td>
                          <td className="py-4 px-5">
                            <div className="font-bold text-slate-200">{s.title}</div>
                            <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                              <MapPin className="w-3 h-3 text-emerald-500 shrink-0" />
                              <span>{s.location}</span>
                              <span className="text-slate-500">•</span>
                              <span className="font-mono text-[9px] bg-slate-850 px-1.5 py-0.2 rounded font-bold text-emerald-400">{s.category}</span>
                            </div>
                          </td>
                          <td className="py-4 px-5 font-mono text-slate-300 font-bold">
                            ৳{s.price?.toLocaleString()} / night
                          </td>
                          <td className="py-4 px-5">
                            <span className="inline-flex items-center gap-1 bg-emerald-950 text-emerald-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-emerald-900/30">
                              <Award className="w-3 h-3 text-emerald-500" />
                              {s.ecoScore || 90}% Eco
                            </span>
                          </td>
                          <td className="py-4 px-5">
                            <button
                              onClick={() => handleToggleStayAvailability(s.id)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold font-mono transition-colors ${
                                s.available 
                                  ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" 
                                  : "bg-slate-950 text-slate-500 border border-slate-900"
                              }`}
                              title="Toggle Availability"
                            >
                              {s.available ? "Available" : "Fully Booked"}
                            </button>
                          </td>
                          <td className="py-4 px-5 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleOpenEditStay(s)}
                                className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition-colors"
                                title="Edit Lodge"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteStay(s.id)}
                                className="p-1.5 bg-slate-800 hover:bg-rose-950 hover:text-rose-400 text-slate-400 border border-slate-700 hover:border-rose-900/40 rounded-lg transition-colors"
                                title="Delete Lodge"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}


          {/* TAB D: GUIDES DIRECTORY MANAGEMENT */}
          {activeTab === "guides" && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-100 tracking-tight">Ecosystem Guide Registry</h2>
                  <p className="text-xs text-slate-400">Add, adjust specialties, or toggle availability stats for local naturalist guides.</p>
                </div>
                <button
                  onClick={handleOpenAddGuide}
                  className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-sans text-xs font-bold px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Verify New Guide</span>
                </button>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-950/80 border-b border-slate-800 text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                        <th className="py-4 px-5">Avatar</th>
                        <th className="py-4 px-5">Guide Name & Specialty</th>
                        <th className="py-4 px-5">Daily Rate</th>
                        <th className="py-4 px-5">Languages</th>
                        <th className="py-4 px-5">Experience</th>
                        <th className="py-4 px-5">State</th>
                        <th className="py-4 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-xs">
                      {guides.map((g) => (
                        <tr key={g.id} className="hover:bg-slate-850/40 transition-colors">
                          <td className="py-4 px-5 shrink-0">
                            <img 
                              src={g.image} 
                              alt={g.name} 
                              className="w-10 h-10 object-cover rounded-full border border-slate-800"
                              referrerPolicy="no-referrer"
                            />
                          </td>
                          <td className="py-4 px-5">
                            <div className="font-bold text-slate-200">{g.name}</div>
                            <div className="text-[10px] text-slate-400 mt-0.5">{g.category}</div>
                          </td>
                          <td className="py-4 px-5 font-mono text-slate-300 font-bold">
                            ৳{g.price?.toLocaleString()} / day
                          </td>
                          <td className="py-4 px-5 text-slate-300">
                            {g.languages ? g.languages.join(", ") : "Bangla"}
                          </td>
                          <td className="py-4 px-5 font-mono text-slate-400 font-bold">
                            {g.experienceYears || 3} Years
                          </td>
                          <td className="py-4 px-5">
                            <button
                              onClick={() => handleToggleGuideAvailability(g.id)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold font-mono transition-colors ${
                                g.available 
                                  ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" 
                                  : "bg-slate-950 text-slate-500 border border-slate-900"
                              }`}
                              title="Toggle Availability"
                            >
                              {g.available ? "Active" : "Suspended"}
                            </button>
                          </td>
                          <td className="py-4 px-5 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleOpenEditGuide(g)}
                                className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition-colors"
                                title="Edit Guide Profile"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteGuide(g.id)}
                                className="p-1.5 bg-slate-800 hover:bg-rose-950 hover:text-rose-400 text-slate-400 border border-slate-700 hover:border-rose-900/40 rounded-lg transition-colors"
                                title="Delete Profile"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* 3. CRUD MODAL: ECOSTAY */}
      {showStayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200 text-left">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-slate-200 text-sm font-mono uppercase tracking-wider">
                {editingStay ? "Edit Eco-Lodge Property" : "Add New Eco-Lodge"}
              </h3>
              <button 
                onClick={() => setShowStayModal(false)}
                className="text-slate-400 hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveStay} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Property Title</label>
                  <input
                    type="text"
                    required
                    value={stayFormData.title}
                    onChange={(e) => setStayFormData({ ...stayFormData, title: e.target.value })}
                    placeholder="e.g., Shanti Eco Lodge Resort"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Category</label>
                  <select
                    value={stayFormData.category}
                    onChange={(e) => setStayFormData({ ...stayFormData, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Luxury Eco-Resort">Luxury Eco-Resort</option>
                    <option value="Rustic Bamboo Cottage">Rustic Bamboo Cottage</option>
                    <option value="Swamp-View Treehouse">Swamp-View Treehouse</option>
                    <option value="Waterfront Tent Camp">Waterfront Tent Camp</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Price / Night (BDT)</label>
                  <input
                    type="number"
                    required
                    value={stayFormData.price}
                    onChange={(e) => setStayFormData({ ...stayFormData, price: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Location Area</label>
                  <input
                    type="text"
                    required
                    value={stayFormData.location}
                    onChange={(e) => setStayFormData({ ...stayFormData, location: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Eco Score %</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    required
                    value={stayFormData.ecoScore}
                    onChange={(e) => setStayFormData({ ...stayFormData, ecoScore: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Banner Image URL</label>
                  <input
                    type="url"
                    required
                    value={stayFormData.image}
                    onChange={(e) => setStayFormData({ ...stayFormData, image: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 focus:outline-none focus:border-emerald-500 font-mono text-[11px]"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Lodge Description</label>
                  <textarea
                    rows={2}
                    value={stayFormData.description}
                    onChange={(e) => setStayFormData({ ...stayFormData, description: e.target.value })}
                    placeholder="Enter short promo description text..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Special Eco Features (Comma Separated)</label>
                  <input
                    type="text"
                    value={stayFormData.features}
                    onChange={(e) => setStayFormData({ ...stayFormData, features: e.target.value })}
                    placeholder="Solar Power, Zero-Waste Dining, Bamboo Framing"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Initial Availability State</label>
                  <select
                    value={stayFormData.available ? "yes" : "no"}
                    onChange={(e) => setStayFormData({ ...stayFormData, available: e.target.value === "yes" })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="yes">Available</option>
                    <option value="no">Booked Out</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Eco Stamp Badge</label>
                  <input
                    type="text"
                    required
                    value={stayFormData.badge}
                    onChange={(e) => setStayFormData({ ...stayFormData, badge: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowStayModal(false)}
                  className="bg-slate-800 hover:bg-slate-750 text-slate-300 px-4 py-2.5 rounded-xl font-bold font-sans"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 px-5 py-2.5 rounded-xl font-bold font-sans shadow-md"
                >
                  Save Property
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* 4. CRUD MODAL: LOCALGUIDE */}
      {showGuideModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200 text-left">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-slate-200 text-sm font-mono uppercase tracking-wider">
                {editingGuide ? "Edit Naturalist Guide Profile" : "Register New Guide"}
              </h3>
              <button 
                onClick={() => setShowGuideModal(false)}
                className="text-slate-400 hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveGuide} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs font-sans">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Guide Name</label>
                  <input
                    type="text"
                    required
                    value={guideFormData.name}
                    onChange={(e) => setGuideFormData({ ...guideFormData, name: e.target.value })}
                    placeholder="e.g., Kabir Ahmed"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Specialty Category</label>
                  <input
                    type="text"
                    required
                    value={guideFormData.category}
                    onChange={(e) => setGuideFormData({ ...guideFormData, category: e.target.value })}
                    placeholder="e.g., Swamp & Wildlife Specialist"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Daily Booking Fee (BDT)</label>
                  <input
                    type="number"
                    required
                    value={guideFormData.price}
                    onChange={(e) => setGuideFormData({ ...guideFormData, price: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Working Area</label>
                  <input
                    type="text"
                    required
                    value={guideFormData.location}
                    onChange={(e) => setGuideFormData({ ...guideFormData, location: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Years Experience</label>
                  <input
                    type="number"
                    required
                    value={guideFormData.experienceYears}
                    onChange={(e) => setGuideFormData({ ...guideFormData, experienceYears: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Profile Photo URL</label>
                  <input
                    type="url"
                    required
                    value={guideFormData.image}
                    onChange={(e) => setGuideFormData({ ...guideFormData, image: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 focus:outline-none focus:border-emerald-500 font-mono text-[11px]"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Spoken Languages (Comma Separated)</label>
                  <input
                    type="text"
                    value={guideFormData.languages}
                    onChange={(e) => setGuideFormData({ ...guideFormData, languages: e.target.value })}
                    placeholder="Bangla, English, Sylheti"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Bio Description</label>
                  <textarea
                    rows={2}
                    value={guideFormData.description}
                    onChange={(e) => setGuideFormData({ ...guideFormData, description: e.target.value })}
                    placeholder="Short bio for custom catalog details..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Status Badge</label>
                  <input
                    type="text"
                    required
                    value={guideFormData.badge}
                    onChange={(e) => setGuideFormData({ ...guideFormData, badge: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-mono uppercase tracking-wider text-[10px] font-bold">Availability State</label>
                  <select
                    value={guideFormData.available ? "yes" : "no"}
                    onChange={(e) => setGuideFormData({ ...guideFormData, available: e.target.value === "yes" })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="yes">Active & Available</option>
                    <option value="no">Suspended / On Leave</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowGuideModal(false)}
                  className="bg-slate-800 hover:bg-slate-750 text-slate-300 px-4 py-2.5 rounded-xl font-bold font-sans"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 px-5 py-2.5 rounded-xl font-bold font-sans shadow-md"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
