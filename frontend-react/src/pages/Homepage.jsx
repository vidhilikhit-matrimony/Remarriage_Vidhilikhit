import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { getAssetUrl } from '../utils/assetUrl';
import { 
  HelpCircle, 
  GraduationCap, 
  X, 
  Mail, 
  Milestone, 
  Quote, 
  Calendar, 
  HeartHandshake, 
  Landmark, 
  Eye, 
  MapPin, 
  ArrowLeft, 
  Lock, 
  Award, 
  Phone, 
  Briefcase, 
  Heart, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Menu, 
  ChevronDown, 
  ShieldAlert, 
  Check, 
  Star, 
  ChevronUp,
  FileText,
  Loader2
} from 'lucide-react';
import { toast } from 'sonner';
const VasudevImg = getAssetUrl('/assets/vasudev.webp');
const AjeetImg = getAssetUrl('/assets/ajeet.webp');
const LogoImg = getAssetUrl('/assets/vidhilikhit_logo.webp');
const BookCoverImg = getAssetUrl('/assets/vidhilikhit_book_cover.webp');
const HeroBgImg = getAssetUrl('/assets/hero_wedding.jpg');
const CentralLogoImg = getAssetUrl('/assets/central_logo.webp');
import { mockFaqs } from '../data/mockData';
import { FaWhatsapp } from 'react-icons/fa';
import { mockProfiles } from '../data/mockData';
import api from '../services/api';
import { getAllProfiles, getPublicStats } from '../services/profileService';
import AllReligionsImg from '../assets/all-religions.png';

const Header = ({ visitorCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    setMobileMenuOpen(false);
    navigate('/');
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm py-3.5' 
          : 'bg-white/90 backdrop-blur-sm border-b border-slate-100 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="relative">
              <img 
                src={LogoImg} 
                alt="Remarriage Vidhilikhit" 
                className="w-10 h-10 rounded-xl object-contain shadow-sm bg-white p-0.5 border border-slate-100 group-hover:scale-105 transition-transform" 
              />
              <span className="absolute -top-1 -right-1.5 bg-[#fbbf24] text-[#1e40af] text-[7px] font-black px-1 py-0.5 rounded-full border border-white leading-none shadow-sm">
                2nd
              </span>
            </div>
            <div className="flex flex-col text-left">
              <span className="font-serif font-black text-lg sm:text-xl tracking-tight text-[#1e40af] leading-none">
                Remarriage Vidhilikhit
              </span>
              <span className="text-[8px] sm:text-[9px] uppercase font-black tracking-widest text-[#e15252] mt-1">
                A BRIGHT RAY OF HOPE
              </span>
            </div>
          </a>

           {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600 text-sm tracking-wide">
              {visitorCount !== null && (
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-primary-600 text-[10px] font-bold tracking-wide normal-case">
                  <Eye className="w-3 h-3" />
                  <span className="text-slate-500">Total Visitors:</span>
                  <span>{visitorCount}</span>
                </span>
              )}
              <a href="#home" className="hover:text-primary-600 transition-colors">Home</a>
              <a href="#profiles" className="hover:text-primary-600 transition-colors">Profiles</a>
              <button onClick={() => navigate('/gallery')} className="hover:text-primary-600 transition-colors">Gallery</button>
              <a href="#about" className="hover:text-primary-600 transition-colors">Why Us</a>
              <a href="#about-us" className="hover:text-primary-600 transition-colors">About Us</a>
              <a href="#faqs" className="hover:text-primary-600 transition-colors">FAQ</a>
            </nav>
            <div className="flex items-center gap-5 border-l border-slate-200 pl-6">
              {isAuthenticated ? (
                <>
                  <Link to={user?.isAdmin ? '/admin/dashboard' : '/profiles'} className="px-6 py-3 rounded-xl bg-primary-600 text-white text-sm font-bold hover:bg-primary-700 transition-all duration-300 shadow-md">
                    Dashboard
                  </Link>
                  <button onClick={handleLogout} className="text-sm font-bold text-slate-600 hover:text-primary-600 transition-colors">
                    Log Out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-sm font-bold text-slate-600 hover:text-primary-600 transition-colors">
                    Log In
                  </Link>
                  <Link 
                    to="/register" 
                    className="px-6 py-3 rounded-xl bg-primary-600 text-white text-sm font-bold hover:bg-primary-700 transition-all duration-300 shadow-md hover:-translate-y-0.5 animate-fade-in"
                  >
                    Register Free
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div 
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-lg transition-all duration-300 ease-in-out ${
          mobileMenuOpen 
            ? 'opacity-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="px-6 py-8 flex flex-col gap-6">
          {/* Visitor Count Mobile */}
          {visitorCount !== null && (
            <div className="flex items-center gap-2 py-2 px-3 rounded-xl bg-orange-50 border border-orange-200">
              <Eye className="w-4 h-4 text-primary-600" />
              <span className="text-xs font-bold text-slate-500">Total Visitors:</span>
              <span className="text-sm font-extrabold text-primary-600">{visitorCount}</span>
            </div>
          )}

          <nav className="flex flex-col gap-5 pt-4">
            <a href="#home" className="text-base font-bold text-slate-900" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#profiles" className="text-base font-bold text-slate-900" onClick={() => setMobileMenuOpen(false)}>Profiles</a>
            <button onClick={() => { navigate('/gallery'); setMobileMenuOpen(false); }} className="text-base font-bold text-slate-900 text-left">Gallery</button>
            <a href="#about" className="text-base font-bold text-slate-900" onClick={() => setMobileMenuOpen(false)}>Why Us</a>
            <a href="#about-us" className="text-base font-bold text-slate-900" onClick={() => setMobileMenuOpen(false)}>About Us</a>
            <a href="#faqs" className="text-base font-bold text-slate-900" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
          </nav>
          <div className="flex flex-col gap-3 pt-6 border-t border-slate-100">
            {isAuthenticated ? (
               <>
                 <Link to={user?.isAdmin ? '/admin/dashboard' : '/profiles'} className="w-full py-3 text-center rounded-xl bg-primary-600 text-white font-bold shadow-md" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
                 <button onClick={handleLogout} className="w-full py-3 text-center rounded-xl border border-slate-200 text-slate-900 font-bold">Log Out</button>
               </>
            ) : (
               <>
                 <Link to="/login" className="w-full py-3 text-center rounded-xl border border-slate-200 text-slate-900 font-bold" onClick={() => setMobileMenuOpen(false)}>Log In</Link>
                 <Link 
                   to="/register" 
                   className="w-full py-3 text-center rounded-xl bg-primary-600 text-white font-bold shadow-md"
                   onClick={() => setMobileMenuOpen(false)}
                 >
                   Register Free
                 </Link>
               </>
            )}
          </div>
        </div>
      </div>

    </header>
  );
};

const slideshowImages = [
  {
    url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
    alt: "Happy Indian couple smiling"
  },
  {
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    alt: "Wedding ceremony celebration"
  },
  {
    url: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80",
    alt: "Traditional wedding hands holding"
  }
];

const HeroSlideshow = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideshowImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[550px] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white group">
      {/* Slides */}
      {slideshowImages.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.url}
            alt={slide.alt}
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle vignette overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent" />
        </div>
      ))}

      {/* Floating Remarriage VidhiLikhit text badge INSIDE the photo */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-[85%] bg-white/95 backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-xl border border-orange-100 text-center transition-all group-hover:scale-105 duration-300">
        <h4 className="font-serif font-black text-lg text-primary-600 tracking-wide">
          Remarriage VidhiLikhit
        </h4>
        <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1">
          A Bright Ray of Hope for Second Beginnings
        </p>
      </div>

      {/* Slide dots */}
      <div className="absolute top-6 right-6 flex gap-2 z-10 bg-slate-950/40 backdrop-blur-md px-3 py-1.5 rounded-full">
        {slideshowImages.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'bg-primary-500 w-4' : 'bg-white/60'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

const Hero = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [stats, setStats] = useState({ total: 0, male: 0, female: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getPublicStats();
        if (response.success) {
          setStats(response.data);
        }
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <section 
      id="home" 
      className="relative min-h-[650px] lg:min-h-[720px] flex items-center pt-32 pb-24 lg:pt-40 lg:pb-32 bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: `url(${HeroBgImg})` }}
    >
      {/* Dark elegant overlay to match the premium dark background */}
      <div className="absolute inset-0 bg-slate-950/80" />
      
      {/* Subtle warm glow highlights */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & Actions */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-[#f43f5e] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 fill-current text-[#f43f5e] animate-pulse" /> A BRIGHT RAY FOR DESERTED LIFE
            </div>

            {/* Heading */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black text-white leading-tight tracking-tight">
                Open for all communities <br />
                and religions.
              </h1>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-slate-300 leading-tight">
                Every Life Deserves a <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-[#e15252] bg-clip-text text-transparent font-black">Beautiful Sequel</span>
              </h2>
            </div>

            {/* Paragraph */}
            <p className="text-base sm:text-lg text-slate-300 font-medium leading-relaxed max-w-xl">
              Uniting hearts with trust, respect, and mutual understanding. Whether you are divorced, widowed, separated, or a single parent, <strong className="text-white font-black">Remarriage Vidhilikhit</strong> is open to all communities and religions, helping you find your true companion.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              {isAuthenticated ? (
                <>
                  <Link 
                    to="/profiles"
                    className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#e15252] to-[#e15252]/90 hover:from-[#c93f3f] hover:to-[#c93f3f]/90 text-white font-bold rounded-full shadow-lg transition-all transform hover:-translate-y-0.5"
                  >
                    <span>Explore Matches</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                  <Link 
                    to="/profiles"
                    className="inline-flex items-center justify-center px-8 py-4 border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold rounded-full transition-all transform hover:-translate-y-0.5"
                  >
                    <span>Dashboard</span>
                  </Link>
                </>
              ) : (
                <>
                  <Link 
                    to="/register"
                    className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#e15252] to-[#e15252]/90 hover:from-[#c93f3f] hover:to-[#c93f3f]/90 text-white font-bold rounded-full shadow-lg transition-all transform hover:-translate-y-0.5"
                  >
                    <span>Connect with us</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                  <Link 
                    to="/login"
                    className="inline-flex items-center justify-center px-8 py-4 border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold rounded-full transition-all transform hover:-translate-y-0.5"
                  >
                    <span>Learn More</span>
                  </Link>
                </>
              )}
            </div>

            {/* Stats Cards Row */}
            <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-700/60 max-w-lg">
              <div className="flex-1 min-w-[120px] bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 shadow-md text-left">
                <div className="text-xl sm:text-2xl font-serif font-black text-[#f43f5e]">{stats.total}+</div>
                <div className="text-[9px] text-slate-300 font-bold uppercase tracking-wider mt-1">Total Profiles</div>
              </div>
              <div className="flex-1 min-w-[120px] bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 shadow-md text-left">
                <div className="text-xl sm:text-2xl font-serif font-black text-[#10b981]">{stats.male}+</div>
                <div className="text-[9px] text-slate-300 font-bold uppercase tracking-wider mt-1">Male Profiles</div>
              </div>
              <div className="flex-1 min-w-[120px] bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 shadow-md text-left">
                <div className="text-xl sm:text-2xl font-serif font-black text-[#f59e0b]">{stats.female}+</div>
                <div className="text-[9px] text-slate-300 font-bold uppercase tracking-wider mt-1">Female Profiles</div>
              </div>
            </div>
          </div>

          {/* Right Column: All Religions Emblem */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end mt-12 lg:mt-0 relative z-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative group w-full max-w-xs sm:max-w-sm lg:max-w-md aspect-square">
              {/* Decorative background glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-amber-400 via-rose-500 to-indigo-500 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-300 animate-spin-slow" style={{ animationDuration: '15s' }} />
              
              {/* Image container */}
              <div className="relative h-full w-full bg-slate-900/50 backdrop-blur-sm rounded-full overflow-hidden border-[12px] border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                <img 
                  src={AllReligionsImg} 
                  alt="All Religions, One Platform" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 lg:-bottom-8 lg:-right-8 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300 hidden sm:block">
                <div className="text-center">
                  <div className="text-xl lg:text-2xl font-black font-serif text-white leading-none">ALL</div>
                  <div className="text-[10px] uppercase tracking-widest text-amber-400 font-bold mt-1">Faiths Welcome</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const SuccessMilestones = () => {
  return (
    <section id="milestones" className="py-20 bg-transparent border-t border-slate-200/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-primary-600 text-xs font-bold uppercase tracking-widest">
            <Milestone className="w-4 h-4 text-primary-600" /> Over a Decade of Trust
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-slate-900 tracking-tight leading-tight">
            Running Successfully Since 2017
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
            From a humble local registry to a state-of-the-art matchmaking platform, we celebrate a journey built on absolute trust.
          </p>
        </div>

        {/* Stats metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-20 max-w-2xl mx-auto">
          
          <div className="bg-blue-50/50 p-8 rounded-2xl border border-blue-100/50 text-center space-y-3 hover:bg-white hover:shadow-xl hover:border-slate-200 transition-all duration-300">
            <div className="text-4xl font-serif font-black text-primary-600">9+</div>
            <h4 className="text-sm font-bold text-slate-900">Years of Trust</h4>
            <p className="text-xs text-slate-500 font-medium">Serving individuals and communities with dignity since 2017.</p>
          </div>

          <div className="bg-blue-50/50 p-8 rounded-2xl border border-blue-100/50 text-center space-y-3 hover:bg-white hover:shadow-xl hover:border-slate-200 transition-all duration-300">
            <div className="text-4xl font-serif font-black text-primary-600">100%</div>
            <h4 className="text-sm font-bold text-slate-900">Safe Registry</h4>
            <p className="text-xs text-slate-500 font-medium">Strict confidentiality controls and discreet profiles.</p>
          </div>

        </div>

        {/* Milestone Timeline */}
        <div className="max-w-3xl mx-auto relative border-l border-blue-100 pl-8 sm:pl-12 space-y-16 text-left">
          
          <div className="relative">
            <div className="absolute -left-[41px] sm:-left-[57px] top-1 w-5 h-5 rounded-full bg-white border-4 border-primary-600 shadow-sm" />
            <div className="space-y-2">
              <span className="text-primary-700 text-xs font-bold tracking-widest uppercase">2017</span>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-slate-900">Humble Beginnings</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                Registered on 12th Jan 2017 by founder Mr. Vasudev B. Allagikar. Established originally as a trusted Brahmin matrimony service to ensure simple, secure, and value-based matchmaking.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-[41px] sm:-left-[57px] top-1 w-5 h-5 rounded-full bg-white border-4 border-primary-600 shadow-sm" />
            <div className="space-y-2">
              <span className="text-primary-700 text-xs font-bold tracking-widest uppercase">2020</span>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-slate-900">Community Expansion</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                Expanded operations to serve the Lingayat community, integrating advanced identity checks. Profile registry grew to over 5,000+ checked biodatas, earning deep community support.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-[41px] sm:-left-[57px] top-1 w-5 h-5 rounded-full bg-white border-4 border-primary-600 shadow-sm" />
            <div className="space-y-2">
              <span className="text-primary-700 text-xs font-bold tracking-widest uppercase">2023</span>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-slate-900">Platform Growth</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                Grew the platform capabilities with modern search options and advanced filtering. Blending family traditions with technical innovations under the guidance of Mr. Ajeet Allagikar.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-[41px] sm:-left-[57px] top-1 w-5 h-5 rounded-full bg-primary-600 border-4 border-white shadow-sm ring-1 ring-primary-600" />
            <div className="space-y-2">
              <span className="text-primary-700 text-xs font-bold tracking-widest uppercase">2025 - Present</span>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-slate-900">Dedicated Remarriage Platform</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                Recognizing that endings can be beautiful beginnings, we scaled our platform to serve all religions and communities with a dedicated remarriage portal. Designed with empathetic filters for divorced, widowed, separated, and single parents to find companionship with respect.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

const ProfileSection = ({ searchFilters }) => {
  const [genderFilter, setGenderFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [religionFilter, setReligionFilter] = useState('All');
  const [childrenFilter, setChildrenFilter] = useState('All');
  const scrollRef = useRef(null);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  const capitalize = (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const handleProfileClick = (id) => {
    if (isAuthenticated) {
      navigate(`/profile/${id}`);
    } else {
      navigate('/register');
    }
  };

  useEffect(() => {
    if (searchFilters) {
      if (searchFilters.lookingFor) setGenderFilter(searchFilters.lookingFor === 'Bride' ? 'Bride' : 'Groom');
      if (searchFilters.maritalStatus) setStatusFilter(searchFilters.maritalStatus);
      if (searchFilters.religion) setReligionFilter(searchFilters.religion);
      if (searchFilters.hasChildren) setChildrenFilter(searchFilters.hasChildren);
    }
  }, [searchFilters]);

  useEffect(() => {
    const fetchProfiles = async () => {
      setLoading(true);
      try {
        const queryParams = {
          publishedOnly: 'true',
          limit: 12
        };
        if (genderFilter !== 'All') {
          queryParams.gender = genderFilter === 'Bride' ? 'Female' : 'Male';
        }
        if (statusFilter !== 'All') {
          queryParams.maritalStatus = statusFilter.toLowerCase();
        }
        if (religionFilter !== 'All') {
          queryParams.religion = religionFilter;
        }

        const res = await getAllProfiles(queryParams);
        if (res.success && res.data) {
          setProfiles(res.data.profiles || []);
        }
      } catch (err) {
        console.error('Error fetching homepage profiles:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfiles();
  }, [genderFilter, statusFilter, religionFilter]);

  const filteredProfiles = useMemo(() => {
    return profiles.filter(profile => {
      let matchChildren = true;
      if (childrenFilter === 'None') {
        matchChildren = !profile.children || profile.children.toLowerCase().includes('none');
      } else if (childrenFilter === 'Yes') {
        matchChildren = profile.children && !profile.children.toLowerCase().includes('none');
      }
      return matchChildren;
    });
  }, [profiles, childrenFilter]);

  const resetFilters = () => {
    setGenderFilter('All');
    setStatusFilter('All');
    setReligionFilter('All');
    setChildrenFilter('All');
  };

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  return (
    <section id="profiles" className="py-24 bg-transparent border-t border-orange-100 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-orange-100 rounded-full text-primary-600 mb-2">
            <HeartHandshake className="w-8 h-8" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-slate-900 tracking-tight leading-tight">
            Explore Verified Profiles
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
            Connect with genuine, serious matches looking for a second beginning in life. Every profile is manually checked for safety, respect, and authenticity.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-5 rounded-3xl border border-orange-100 shadow-sm mb-12 flex flex-wrap gap-4 items-center justify-between text-left">
          <div className="flex flex-wrap gap-6">
            
            {/* Gender Filter */}
            <div>
              <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Looking For</span>
              <div className="inline-flex rounded-xl bg-slate-100 p-1">
                {['All', 'Bride', 'Groom'].map((role) => (
                  <button
                    key={role}
                    onClick={() => setGenderFilter(role)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      genderFilter === role 
                        ? 'bg-primary-600 text-white shadow-sm' 
                        : 'text-slate-600 hover:text-primary-600'
                    }`}
                  >
                    {role === 'All' ? 'All' : role === 'Bride' ? 'Brides' : 'Grooms'}
                  </button>
                ))}
              </div>
            </div>

            {/* Marital Status Filter */}
            <div>
              <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Status</span>
              <div className="inline-flex rounded-xl bg-slate-100 p-1">
                {['All', 'Divorced', 'Widowed'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      statusFilter === status 
                        ? 'bg-primary-600 text-white shadow-sm' 
                        : 'text-slate-600 hover:text-primary-600'
                    }`}
                  >
                    {status === 'All' ? 'All' : status === 'Divorced' ? 'Divorced' : 'Widowed'}
                  </button>
                ))}
              </div>
            </div>

            {/* Children Filter */}
            <div>
              <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Children</span>
              <div className="inline-flex rounded-xl bg-slate-100 p-1">
                {['All', 'Yes', 'None'].map((child) => (
                  <button
                    key={child}
                    onClick={() => setChildrenFilter(child)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      childrenFilter === child 
                        ? 'bg-primary-600 text-white shadow-sm' 
                        : 'text-slate-600 hover:text-primary-600'
                    }`}
                  >
                    {child === 'All' ? 'All' : child === 'Yes' ? 'Has Kids' : 'No Kids'}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Reset Filters Option */}
          <button
            onClick={resetFilters}
            className="text-xs font-black text-primary-600 hover:text-primary-700 hover:bg-orange-50 transition-colors px-4 py-2 rounded-xl"
          >
            Clear All Filters
          </button>
        </div>

        {/* Profiles Carousel */}
        {loading ? (
          <div className="relative group/carousel">
            <div className="flex gap-6 overflow-x-auto pb-6 px-1" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="snap-start shrink-0 w-80 bg-white rounded-3xl border border-slate-100 overflow-hidden animate-pulse">
                  <div className="bg-slate-100 h-72 w-full" />
                  <div className="p-5 flex flex-col gap-4">
                    <div className="h-4 bg-slate-200 rounded w-3/4" />
                    <div className="h-3 bg-slate-100 rounded w-1/2" />
                    <div className="h-3 bg-slate-100 rounded w-2/3" />
                    <div className="h-3 bg-slate-100 rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : filteredProfiles.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-orange-100 shadow-sm max-w-xl mx-auto p-8">
            <div className="text-slate-400 text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-serif font-bold text-slate-800 mb-2">No Profiles Match Your Criteria</h3>
            <p className="text-slate-500 text-sm mb-6">
              Try loosening your filters or resetting the search widget to view a wider list of companions.
            </p>
            <button
              onClick={resetFilters}
              className="px-6 py-2.5 rounded-full bg-primary-600 text-white text-xs font-bold shadow-md hover:bg-primary-700 transition-all"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="relative group/carousel">
            {/* Scroll Buttons */}
            <button
              onClick={scrollLeft}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white hover:bg-primary-600 hover:text-white text-slate-800 border border-slate-200 shadow-lg rounded-full flex items-center justify-center transition-all duration-300 opacity-0 group-hover/carousel:opacity-100"
              aria-label="Previous profiles"
            >
              ←
            </button>
            
            <button
              onClick={scrollRight}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white hover:bg-primary-600 hover:text-white text-slate-800 border border-slate-200 shadow-lg rounded-full flex items-center justify-center transition-all duration-300 opacity-0 group-hover/carousel:opacity-100"
              aria-label="Next profiles"
            >
              →
            </button>

            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 px-1"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filteredProfiles.map((profile) => {
                const age = profile.age;
                const firstName = profile.firstName || 'Unknown';
                const lastName = profile.lastName || '';
                const displayName = isAuthenticated ? `${firstName} ${lastName}`.trim() : firstName;
                const profileCode = profile.profileCode || '';
                const caste = profile.caste || '';
                const education = profile.education || '';
                const location = profile.currentLocation || '';
                const maritalStatus = profile.maritalStatus || '';
                const photoUrl = profile.photoUrl;

                return (
                  <div
                    key={profile._id}
                    onClick={() => handleProfileClick(profile._id)}
                    className="snap-start shrink-0 w-80 bg-white rounded-3xl border border-slate-100 overflow-hidden flex flex-col hover:shadow-[0_20px_50px_rgba(234,88,12,0.12)] transition-all duration-500 cursor-pointer relative"
                  >
                    
                    {/* Photo & Badge */}
                    <div className="relative h-72 bg-slate-100 overflow-hidden">
                      {photoUrl ? (
                        <img
                          src={photoUrl}
                          alt={firstName}
                          className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-slate-100">
                          <User className="w-16 h-16 text-slate-300" />
                        </div>
                      )}
                      {/* Elegant dark overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/10 to-transparent" />
                      
                      {/* Verified Badge */}
                      {profile.isPublished && (
                        <div className="absolute top-4 right-4 bg-emerald-600 text-white text-[9px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm uppercase tracking-wider">
                          <ShieldCheck className="w-3.5 h-3.5" /> Verified
                        </div>
                      )}

                      {/* ID Badge */}
                      <div className="absolute top-4 left-4 bg-primary-950/80 backdrop-blur-sm text-white text-[8px] font-black px-2 py-1 rounded-md tracking-wider">
                        ID: {profileCode}
                      </div>

                      {/* Name and Basic Title */}
                      <div className="absolute bottom-4 left-5 right-5 text-left text-white">
                        <h3 className="font-serif font-extrabold text-xl leading-snug drop-shadow-md">
                          {displayName}
                        </h3>
                        <p className="text-[10px] font-bold text-orange-400 drop-shadow-sm uppercase tracking-widest mt-0.5">
                          {capitalize(maritalStatus)}{profile.children ? ` • ${profile.children}` : ''}
                        </p>
                      </div>
                    </div>

                    {/* Details Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between text-left space-y-4">
                      <div className="space-y-3">
                        
                        {/* Stats Icons */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-slate-600">
                          <div className="flex items-center gap-1.5">
                            <span className="text-primary-600">🎂</span>
                            <span>{age} yrs {profile.height ? `• ${profile.height}` : ''}</span>
                          </div>
                          <div className="flex items-center gap-1.5 truncate">
                            <span className="text-emerald-600">🕌</span>
                            <span className="truncate">{profile.religion || 'Hindu'} {caste ? `(${caste})` : ''}</span>
                          </div>
                          <div className="flex items-center gap-1.5 truncate">
                            <GraduationCap className="w-4 h-4 text-primary-600 shrink-0" />
                            <span className="truncate">{education || 'Not specified'}</span>
                          </div>
                          <div className="flex items-center gap-1.5 truncate">
                            <Briefcase className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span className="truncate">{profile.occupation || 'Not specified'}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 text-xs font-bold text-slate-500">
                          <MapPin className="w-3.5 h-3.5 text-primary-600 shrink-0" />
                          <span>{location || 'Not specified'}</span>
                        </div>

                        {/* Short Quote */}
                        <p className="text-xs text-slate-500 italic bg-orange-50/40 p-2.5 rounded-xl border border-orange-100/50 leading-relaxed font-medium line-clamp-3">
                          "{profile.expectations || 'Looking for a kind and understanding partner to start a new chapter of life.'}"
                        </p>
                      </div>

                      {/* Action Button */}
                      <button
                        className="w-full py-2.5 rounded-xl bg-slate-50 hover:bg-primary-600 text-slate-700 hover:text-white font-bold text-xs tracking-wider uppercase border border-slate-100 hover:border-transparent flex items-center justify-center gap-2 transition-all duration-300"
                      >
                        <Eye className="w-4 h-4" />
                        View Contact Details
                      </button>

                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* View More Button */}
        <div className="text-center mt-12">
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-extrabold text-white bg-slate-900 hover:bg-primary-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Create Profile to View Perfect Matches
          </Link>
        </div>

      </div>
    </section>
  );
};const DownloadPdfModal = ({ isOpen, onClose }) => {
  const [religion, setReligion] = useState('all');
  const [caste, setCaste] = useState('all');
  const [gender, setGender] = useState('all');
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleDownload = async () => {
    const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
    setError('');
    setIsDownloading(true);
    try {
      const query = new URLSearchParams({ religion, caste, gender }).toString();
      const response = await fetch(`${API_BASE}/reports/profiles/public?${query}`, {
        method: 'GET'
      });

      if (!response.ok) {
        let msg = 'No published profiles found for the selected filters.';
        try {
          const body = await response.json();
          msg = body?.message || msg;
        } catch { }
        setError(msg);
        return;
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      const religionLabel = religion !== 'all' ? religion : 'All';
      const genderLabel = gender !== 'all' ? gender.charAt(0).toUpperCase() + gender.slice(1) : 'Both';
      
      link.href = url;
      link.download = religion !== 'all' ? `VidhiLikhit_${religionLabel}_${genderLabel}_Profiles.pdf` : `VidhiLikhit_${genderLabel}_Profiles.pdf`;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success('PDF downloaded successfully!');
      onClose();
    } catch (err) {
      setError('Network error. Please check your connection.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md transition-opacity duration-300">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl relative overflow-hidden flex flex-col p-8 text-center">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-primary-655 p-1.5 hover:bg-slate-50 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon */}
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-700 mb-6 border border-red-100 shadow-sm">
          <FileText className="w-8 h-8" />
        </div>

        {/* Title & Desc */}
        <h2 className="text-2xl sm:text-3xl font-serif font-black text-slate-900 leading-tight mb-2">
          Download Verified PDFs
        </h2>
        <p className="text-xs sm:text-sm leading-relaxed mb-6 font-medium text-slate-500">
          Instantly download trusted, detailed biodata PDFs. A bright ray of hope for finding your perfect match in your community.
        </p>

        {/* Form Fields */}
        <div className="space-y-5 text-left mb-6">
          {/* Select Religion */}
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">
              Select Religion
            </label>
            <select
              value={religion}
              onChange={e => { setReligion(e.target.value); setError(''); }}
              className="w-full px-4 py-3 text-xs rounded-xl bg-slate-50 border border-slate-200 outline-none focus:border-primary-600 font-semibold text-slate-800 cursor-pointer"
            >
              <option value="all">All Religions</option>
              <option value="Hindu">Hindu</option>
              <option value="Buddh">Buddh</option>
              <option value="Jain">Jain</option>
              <option value="Sikh">Sikh</option>
              <option value="Islam">Islam</option>
              <option value="Christianity">Christianity</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Select Gender */}
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">
              Select Gender
            </label>
            <select
              value={gender}
              onChange={e => { setGender(e.target.value); setError(''); }}
              className="w-full px-4 py-3 text-xs rounded-xl bg-slate-50 border border-slate-200 outline-none focus:border-primary-600 font-semibold text-slate-800 cursor-pointer"
            >
              <option value="all">Both</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-4 px-4 py-2.5 rounded-xl bg-red-50 border border-red-100 text-red-750 text-xs font-bold text-left">
            ⚠️ {error}
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-800 hover:from-primary-700 hover:to-primary-900 text-white font-extrabold text-xs tracking-wider uppercase shadow-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isDownloading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Downloading Profiles...
            </>
          ) : (
            'Download Profiles Now'
          )}
        </button>

      </div>
    </div>
  );
};

const PDFShortlist = () => {
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);

  return (
    <>
      <section className="py-20 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-[0.04] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center space-y-6 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-primary-300 text-xs font-bold uppercase tracking-wider">
              📝 Premium Feature
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight leading-tight">
              Download Verified PDF Profiles Instantly
            </h2>
            <p className="text-slate-350 text-sm sm:text-base leading-relaxed font-medium">
              Shortlist your favorites offline. Instantly download detailed biodata PDFs of verified matching profiles complete with personal, educational, and professional details.
            </p>
            <button
              onClick={() => setIsDownloadModalOpen(true)}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-extrabold text-white bg-primary-600 hover:bg-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Access Biodata PDFs <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <DownloadPdfModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
      />
    </>
  );
};

const WhyChooseUs = () => {
  return (
    <section id="about" className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-primary-600 text-xs font-bold uppercase tracking-widest">
            <Star className="w-4 h-4 fill-current" /> Trusted Since 2017
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-slate-900 tracking-tight leading-tight">
            Designed for Second Beginnings
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
            Finding a partner after divorce or loss requires an approach built on transparency, safety, and mutual understanding. Here is how we make it secure.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-blue-50/20 p-8 rounded-2xl border border-blue-100/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left group">
            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-6 text-slate-900 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-serif font-bold text-slate-900 mb-3">Discreet Privacy</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              We respect your need for confidentiality. Control photo visibility, restrict who can view your contacts, and browse with complete discretion.
            </p>
          </div>

          <div className="bg-blue-50/20 p-8 rounded-2xl border border-blue-100/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left group">
            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-6 text-slate-900 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
              <Heart className="w-6 h-6 fill-current" />
            </div>
            <h3 className="text-lg font-serif font-bold text-slate-900 mb-3">Single Parent Welcome</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Find partners who welcome and embrace families. Our custom filters show children status clearly, facilitating transparent matchings.
            </p>
          </div>

          <div className="bg-blue-50/20 p-8 rounded-2xl border border-blue-100/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left group">
            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-6 text-slate-900 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-serif font-bold text-slate-900 mb-3">100% ID Verified</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              We strictly verify Government-issued IDs and marital declarations for high-integrity connections.
            </p>
          </div>

          <div className="bg-blue-50/20 p-8 rounded-2xl border border-blue-100/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left group">
            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-6 text-slate-900 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-serif font-bold text-slate-900 mb-3">Transition Guidance</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Transitioning into a remarriage involves deep emotional care. Access specialized relationship counseling to help you and your children adapt.
            </p>
          </div>

        </div>

        {/* Highlighted Banner */}
        <div className="mt-16 bg-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="space-y-4 max-w-2xl relative z-10">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold leading-tight">
              A Trusted Registry Grounded in Community Support
            </h3>
            <p className="text-base text-slate-300 leading-relaxed">
              Registered in 2017, Remarriage Vidhilikhit represents a sacred bridge of hope. We bring modern secure technology and deep respect for cultural and religious values together to deliver a safe matchmaking environment.
            </p>
          </div>
          <div className="shrink-0 flex flex-col items-center justify-center bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10 text-center w-full lg:w-auto relative z-10">
            <span className="text-3xl font-serif font-bold text-white mb-2">Kalaburagi</span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-300">Karnataka Headquarters</span>
          </div>
        </div>

      </div>
    </section>
  );
};

const BookFeaturedSection = () => {
  return (
    <section id="book-section" className="py-24 bg-transparent border-t border-orange-100 scroll-mt-12 relative overflow-hidden">
      {/* Decorative background glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-primary-100/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-amber-100/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Book Cover Preview */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group max-w-sm sm:max-w-md w-full">
              {/* Decorative background glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-amber-500 rounded-3xl blur opacity-20 group-hover:opacity-35 transition duration-1000 group-hover:duration-200" />
              
              {/* Main Card */}
              <div className="relative bg-white p-4 sm:p-5 rounded-3xl border border-blue-100/50 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden">
                <img 
                  src={BookCoverImg} 
                  alt="VidhiLikhit - A Bright Ray for Deserted Life" 
                  className="w-full h-auto rounded-2xl object-contain shadow-sm group-hover:scale-[1.01] transition-transform duration-500" 
                />
                
                {/* Overlay Badge */}
                <span className="absolute top-8 right-8 bg-primary-600 text-white text-[10px] uppercase font-bold tracking-widest px-3.5 py-2 rounded-full shadow-lg border border-white/10">
                  Guidebook
                </span>
                
                {/* Details Footer inside Card */}
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-slate-500 text-[11px] font-medium">
                  <span>ISBN: 978-93-49183-10-0</span>
                  <span className="font-semibold text-primary-700 bg-blue-50 px-2 py-0.5 rounded-md">English Edition</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Book Details & Description */}
          <div className="lg:col-span-7 text-left space-y-8">
            <div className="space-y-4">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-primary-700 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 fill-current text-primary-600 animate-pulse" /> Remarriage Guide & Hope
              </div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-slate-900 tracking-tight leading-tight">
                VidhiLikhit
              </h2>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-slate-700 leading-tight">
                A Bright Ray for Deserted Life
              </h3>
              
              {/* Authors & Publisher info */}
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-slate-500 pt-1">
                <span>By <strong className="text-slate-800">Vasudev Bhalchandra Allagikar</strong> & <strong className="text-slate-800">Ajeet Vasudev Allagikar</strong></span>
                <span className="hidden sm:inline text-slate-300">|</span>
                <span>Published by <strong className="text-slate-800">Sri Siddalingeshwara Prakashana</strong></span>
              </div>
            </div>

            {/* Description Paragraph */}
            <div className="space-y-4 text-slate-650 text-sm sm:text-base leading-relaxed font-medium">
              <p>
                Navigating the path to a second marriage holds unique emotional, familial, and social dynamics. Written by the founders and visionaries behind VidhiLikhit Matrimony, this guide serves as a compassionate mentor and a comprehensive resource for rebuilding your life.
              </p>
              <p>
                Whether you are recovering from a divorce, transitioning through parenthood, or coping with bereavement, this book offers key insights, structured solutions, and the wisdom of community support to light your transition.
              </p>
            </div>

            {/* Bulleted Highlights ("Build Lines") */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div className="flex gap-3.5 items-start">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-primary-600 flex items-center justify-center shrink-0 mt-0.5 border border-blue-100 shadow-sm">
                  <Heart className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-slate-900 text-sm">Marriage: Combined Journey</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">Fostering mutual adjustment, alignment of values, and setting transparent expectations for a harmonious union.</p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-primary-600 flex items-center justify-center shrink-0 mt-0.5 border border-blue-100 shadow-sm">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-slate-900 text-sm">Separated / Divorce Solutions</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">Resolving common pain points, dealing with emotional aftermath, and outlining legal and social avenues.</p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-primary-600 flex items-center justify-center shrink-0 mt-0.5 border border-blue-100 shadow-sm">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-slate-900 text-sm">Widow / Widower Support</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">Extending a warm helping hand to process bereavement, adapt to lifestyle changes, and embrace new beginnings.</p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-primary-600 flex items-center justify-center shrink-0 mt-0.5 border border-blue-100 shadow-sm">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-slate-900 text-sm">Founded on Legacy</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">Enriched with years of dedicated experience and values of community matchmaking since 2017.</p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="https://amzn.in/d/09MuwwCa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold rounded-xl shadow-lg shadow-primary-600/20 hover:shadow-primary-700/30 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>Buy & Download on Amazon</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              
              <a 
                href="https://vidhilikhit.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-slate-50 text-[#2563eb] font-bold rounded-xl border border-blue-200 transition-all duration-300"
              >
                <span>Visit Vidhilikhit</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

const AboutUs = () => {
  return (
    <section id="about-us" className="py-24 bg-transparent border-t border-slate-100 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-16 max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-slate-900 tracking-tight leading-tight">
            About VidhiLikhit Matrimony
          </h2>
          <p className="text-base sm:text-lg text-slate-655 font-medium">
            A sacred legacy of uniting families built on values, tradition, and mutual trust.
          </p>
        </div>

        {/* Story & Mission Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start text-left mb-12">
          
          {/* Left Column: Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-serif font-bold text-slate-900 flex items-center gap-2">
                <Landmark className="w-6 h-6 text-primary-600 shrink-0" /> Our Journey & Legacy
              </h3>
              <p className="text-slate-650 text-sm sm:text-base leading-relaxed font-medium">
                Founded on <strong>12th January 2017</strong> and registered in Kalaburagi, Karnataka, VidhiLikhit Matrimony began as a humble initiative by <strong>Mr. Vasudev B. Allagikar</strong>, a devoted father with a noble vision — to create a platform where finding a compatible life partner could be simple, secure, and meaningful.
              </p>
              <p className="text-slate-655 text-sm sm:text-base leading-relaxed font-medium">
                Originally established to serve the Brahmin community, VidhiLikhit Matrimony has expanded its services to the Lingayat community, and now, to **all religions and communities** through our specialized Remarriage platform, recognizing the shared importance of culture, family values, and new beginnings.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-serif font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-6 h-6 text-primary-600 shrink-0" /> Our Mission
              </h3>
              <p className="text-slate-655 text-sm sm:text-base leading-relaxed font-medium">
                Our mission is to simplify the sacred journey of finding a life partner through a trusted, privacy-focused, and user-friendly platform. We understand that marriage is one of life's most important decisions, and we strive to help individuals connect based on values, compatibility, and mutual respect.
              </p>
            </div>

            {/* Core Quote Panel */}
            <div className="p-6 bg-white border-l-4 border-primary-600 rounded-r-2xl shadow-sm">
              <p className="font-serif italic text-slate-900 font-bold text-base sm:text-lg leading-relaxed">
                "Uniting families with faith and tradition, laying the foundation of a trusted platform."
              </p>
              <span className="block text-xs font-bold text-slate-500 mt-2 uppercase tracking-wider">
                — Mr. Vasudev B. Allagikar, Founder
              </span>
            </div>
          </div>

          {/* Right Column: Leadership Profile Cards */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold text-slate-900 mb-6">
              Leadership Continuing The Legacy
            </h3>

            {/* Founder Card */}
            <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex gap-5 items-center hover:shadow-md transition-shadow">
              <img 
                src={VasudevImg} 
                alt="Mr. Vasudev B. Allagikar" 
                className="w-20 h-20 rounded-xl object-cover object-top shrink-0 border border-slate-100"
              />
              <div className="text-left space-y-1">
                <h4 className="font-serif font-bold text-base sm:text-lg text-slate-900">Mr. Vasudev B. Allagikar</h4>
                <p className="text-[10px] uppercase font-bold text-primary-600 tracking-wider">Founder & Guiding Force</p>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  His vision and values laid the foundation of VidhiLikhit, connecting hearts with absolute integrity.
                </p>
              </div>
            </div>

            {/* Technical Director Card */}
            <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex gap-5 items-center hover:shadow-md transition-shadow">
              <img 
                src={AjeetImg} 
                alt="Mr. Ajeet Vasudev Allagikar" 
                className="w-20 h-20 rounded-xl object-cover object-center shrink-0 border border-slate-100"
              />
              <div className="text-left space-y-1">
                <h4 className="font-serif font-bold text-base sm:text-lg text-slate-900">Mr. Ajeet Vasudev Allagikar</h4>
                <p className="text-[10px] uppercase font-bold text-primary-600 tracking-wider">Technical Director</p>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Blends modern technology together with tradition to enhance the matchmaking experience for families across India.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};



const FAQs = () => {
  const [openId, setOpenId] = useState(null);

  const toggleFaq = (id) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  };

  return (
    <section id="faqs" className="py-24 bg-transparent border-t border-orange-100 relative overflow-hidden scroll-mt-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-orange-50 border border-orange-100 rounded-2xl shadow-sm text-primary-600 mb-2">
            <HelpCircle className="w-8 h-8" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-slate-900 tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-medium max-w-xl mx-auto">
            Got questions about privacy, verification, or child custody filters? Here are details to help you out.
          </p>
        </div>

        {/* Collapsible Accordion Grid */}
        <div className="space-y-4">
          {mockFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:border-slate-300 transition-all duration-300 text-left"
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none group"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif font-bold text-slate-900 text-base pr-4 group-hover:text-primary-600 transition-colors">
                    {faq.question}
                  </span>
                  <span className="shrink-0 text-slate-400">
                    {isOpen 
                      ? <ChevronUp className="w-5 h-5 text-primary-600 transition-colors duration-200" /> 
                      : <ChevronDown className="w-5 h-5 group-hover:text-slate-900 transition-colors duration-200" />
                    }
                  </span>
                </button>

                {/* Collapsible Panel */}
                <div 
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-60 border-t border-slate-100' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 py-5 text-sm text-slate-650 leading-relaxed bg-slate-50/50">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10 border-t-4 border-primary-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-slate-800 pb-12 mb-8 text-left">
          
          {/* Column 1: Brand details */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img 
                src={LogoImg} 
                alt="VidhiLikhit Matrimony" 
                className="w-10 h-10 rounded-xl object-contain bg-white p-0.5"
              />
              <span className="font-serif font-bold text-xl tracking-tight text-white">
                VidhiLikhit
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed font-medium">
              "A Bright Ray for Deserted Life" — Serving separated, divorced, and widowed individuals across all religions and communities since 12th Jan 2017.
            </p>
            <div className="pt-2">
              <span className="inline-block px-3 py-1 bg-slate-800 text-slate-350 font-bold text-[10px] rounded-md uppercase tracking-wider">
                Founded by Vasudev B. Allagikar
              </span>
            </div>
          </div>

          {/* Column 2: Contact Details */}
          <div>
            <h4 className="font-serif font-bold text-lg text-white mb-6">
              Contact Headquarters
            </h4>
            <ul className="space-y-4 text-sm text-slate-400 font-medium">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                <span>NGO's Colony, Kalaburagi,<br />Karnataka - 585102</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                <span>+91 8123656445</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                <span>support@vidhilikhit.com</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate Directory */}
          <div>
            <h4 className="font-serif font-bold text-lg text-white mb-6">
              Our Leadership
            </h4>
            <ul className="space-y-4 text-sm text-slate-400 font-medium">
              <li>
                <span className="block text-slate-200 font-bold">Mr. Vasudev B. Allagikar</span>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Founder & Managing Director</span>
              </li>
              <li>
                <span className="block text-slate-200 font-bold">Mr. Ajeet Vasudev Allagikar</span>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Technical Director</span>
              </li>
              <li className="text-xs leading-relaxed text-slate-500 pt-2 font-medium">
                Registered office in Kalaburagi, Karnataka, India. Uniting families with faith, compatibility, and tradition.
              </li>
            </ul>
          </div>

          {/* Column 4: Links / Quick actions */}
          <div>
            <h4 className="font-serif font-bold text-lg text-white mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-slate-400 font-bold">
              <li>
                <a href="#home" className="hover:text-primary-500 transition-colors flex items-center gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-650" /> Home Page
                </a>
              </li>
              <li>
                <a href="#profiles" className="hover:text-primary-500 transition-colors flex items-center gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-650" /> Explore Profiles
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-primary-500 transition-colors flex items-center gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-650" /> Why Choose Us
                </a>
              </li>
              <li>
                <a href="#about-us" className="hover:text-primary-500 transition-colors flex items-center gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-650" /> About Us
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-primary-500 transition-colors flex items-center gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-650" /> FAQ & Help
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-slate-500 gap-6">
          <p className="font-medium">© {new Date().getFullYear()} Remarriage VidhiLikhit. All rights reserved.</p>
          <div className="flex gap-4">
            <a 
              href="https://wa.me/918123656445" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white rounded-xl font-bold shadow-md hover:bg-[#1EBE57] transition-colors duration-300"
            >
              <FaWhatsapp className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

const RegistrationModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Form Fields
  const [creator, setCreator] = useState('self');
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState('Female');
  const [email, setEmail] = useState('');
  
  const [maritalStatus, setMaritalStatus] = useState('Divorced');
  const [children, setChildren] = useState('None');
  const [religion, setReligion] = useState('Hindu');
  const [caste, setCaste] = useState('');

  const [education, setEducation] = useState('');
  const [profession, setProfession] = useState('');
  const [income, setIncome] = useState('');

  const [agreePrivacy, setAgreePrivacy] = useState(true);
  const [agreeVerification, setAgreeVerification] = useState(true);

  if (!isOpen) return null;

  const handleNext = () => {
    setError('');
    if (step === 1) {
      if (!fullName.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (!email.trim() || !email.includes('@')) {
        setError('Please enter a valid email address.');
        return;
      }
    }
    if (step === 3) {
      if (!education.trim()) {
        setError('Please enter your highest education.');
        return;
      }
      if (!profession.trim()) {
        setError('Please enter your current occupation.');
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setError('');
    setStep(prev => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!agreePrivacy || !agreeVerification) {
      setError('You must agree to ID verification and privacy terms to register.');
      return;
    }
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setStep(1);
    setIsSubmitted(false);
    setError('');
    setFullName('');
    setEmail('');
    setCaste('');
    setEducation('');
    setProfession('');
    setIncome('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md transition-opacity duration-300">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Banner strip */}
        <div className="h-2 bg-gradient-to-r from-primary-500 via-orange-500 to-amber-500 shrink-0" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-primary-600 transition-colors p-1.5 bg-slate-50 hover:bg-orange-50 rounded-full z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Container */}
        <div className="p-8 overflow-y-auto flex-1">
          {!isSubmitted ? (
            <div>
              {/* Header Title */}
              <div className="text-center mb-8">
                <h2 className="text-2xl sm:text-3xl font-serif font-black text-slate-900">
                  Begin Your New Chapter
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 font-bold mt-1.5 uppercase tracking-wider">
                  Remarriage VidhiLikhit is open to all faiths
                </p>
              </div>

              {/* Step Progress Indicators */}
              <div className="flex items-center justify-center gap-3 mb-8">
                {[1, 2, 3, 4].map((num) => (
                  <React.Fragment key={num}>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                        step === num
                          ? 'bg-primary-600 text-white ring-4 ring-primary-100'
                          : step > num
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {step > num ? <Check className="w-4 h-4" /> : num}
                    </div>
                    {num < 4 && (
                      <div
                        className={`h-1 w-8 rounded-full ${
                          step > num ? 'bg-emerald-600' : 'bg-slate-100'
                        }`}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Form Content */}
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Step 1: Basic Info */}
                {step === 1 && (
                  <div className="space-y-4 text-left">
                    <div>
                      <label htmlFor="creator" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Profile Created For</label>
                      <select
                        id="creator"
                        value={creator}
                        onChange={(e) => setCreator(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-bold focus:outline-none focus:border-primary-500 focus:bg-white transition-all appearance-none"
                      >
                        <option value="self">Myself</option>
                        <option value="relative">Son / Daughter</option>
                        <option value="sibling">Brother / Sister</option>
                        <option value="friend">Friend / Relative</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="fullname" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                      <input
                        id="fullname"
                        type="text"
                        placeholder="Enter full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-bold focus:outline-none focus:border-primary-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Gender</label>
                      <div className="flex gap-4">
                        {['Female', 'Male'].map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setGender(g)}
                            className={`flex-1 py-3 rounded-xl border text-sm font-black transition-all ${
                              gender === g
                                ? 'bg-orange-50 border-primary-600 text-primary-600'
                                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            {g === 'Female' ? '👩 Bride (Female)' : '👨 Groom (Male)'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                      <input
                        id="email"
                        type="email"
                        placeholder="example@mail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-bold focus:outline-none focus:border-primary-500 focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                )}

                {/* Step 2: Remarriage & Religion Details */}
                {step === 2 && (
                  <div className="space-y-4 text-left">
                    <div>
                      <label htmlFor="marital" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Marital Status</label>
                      <select
                        id="marital"
                        value={maritalStatus}
                        onChange={(e) => setMaritalStatus(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-bold focus:outline-none focus:border-primary-500 focus:bg-white transition-all"
                      >
                        <option value="Divorced">Divorced</option>
                        <option value="Widowed">Widowed</option>
                        <option value="Separated">Separated</option>
                        <option value="Awaiting Divorce">Awaiting Divorce</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="children" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Children Status</label>
                      <select
                        id="children"
                        value={children}
                        onChange={(e) => setChildren(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-bold focus:outline-none focus:border-primary-500 focus:bg-white transition-all"
                      >
                        <option value="None">No Children</option>
                        <option value="1 Child (Living with me)">1 Child (Living with me)</option>
                        <option value="1 Child (Living separately)">1 Child (Living separately)</option>
                        <option value="2 Children (Living with me)">2 Children (Living with me)</option>
                        <option value="2 Children (Living separately)">2 Children (Living separately)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="religion" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Religion</label>
                        <select
                          id="religion"
                          value={religion}
                          onChange={(e) => setReligion(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-bold focus:outline-none focus:border-primary-500 focus:bg-white transition-all"
                        >
                          <option value="Hindu">Hinduism</option>
                          <option value="Sikh">Sikhism</option>
                          <option value="Islam">Islam</option>
                          <option value="Christianity">Christianity</option>
                          <option value="Jainism">Jainism</option>
                          <option value="Others">Others</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="caste" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Caste / Community</label>
                        <input
                          id="caste"
                          type="text"
                          placeholder="e.g. Brahmin, Lingayat, Sunni"
                          value={caste}
                          onChange={(e) => setCaste(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-bold focus:outline-none focus:border-primary-500 focus:bg-white transition-all"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Education & Occupation */}
                {step === 3 && (
                  <div className="space-y-4 text-left">
                    <div>
                      <label htmlFor="education" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Highest Education</label>
                      <input
                        id="education"
                        type="text"
                        placeholder="e.g. B.Tech, MBA, MD, B.Com"
                        value={education}
                        onChange={(e) => setEducation(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-bold focus:outline-none focus:border-primary-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="profession" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Current Occupation</label>
                      <input
                        id="profession"
                        type="text"
                        placeholder="e.g. Business Owner, Software Engineer"
                        value={profession}
                        onChange={(e) => setProfession(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-bold focus:outline-none focus:border-primary-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="income" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Annual Income</label>
                      <select
                        id="income"
                        value={income}
                        onChange={(e) => setIncome(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-bold focus:outline-none focus:border-primary-500 focus:bg-white transition-all"
                      >
                        <option value="">Select Annual Income</option>
                        <option value="Under 3 Lakh">Under ₹3 Lakh</option>
                        <option value="3 to 7 Lakh">₹3 Lakh - ₹7 Lakh</option>
                        <option value="7 to 15 Lakh">₹7 Lakh - ₹15 Lakh</option>
                        <option value="15 to 30 Lakh">₹15 Lakh - ₹30 Lakh</option>
                        <option value="30 Lakh+">₹30 Lakh +</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Step 4: Verification & Agreement */}
                {step === 4 && (
                  <div className="space-y-5 text-left">
                    <div className="p-4 bg-orange-50 border border-orange-100 rounded-2xl flex gap-3 text-slate-700">
                      <ShieldAlert className="w-6 h-6 text-primary-600 shrink-0 mt-0.5" />
                      <div className="text-xs font-bold leading-relaxed">
                        <p className="text-slate-900 font-extrabold mb-1">Mandatory ID Verification Policy</p>
                        To ensure a safe environment, all members must upload a valid Govt. Photo ID before contact unlocks are enabled.
                      </div>
                    </div>

                    <div className="space-y-4 pt-2">
                      <label className="flex items-start gap-3 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={agreeVerification}
                          onChange={(e) => setAgreeVerification(e.target.checked)}
                          className="w-5 h-5 rounded border-slate-350 text-primary-600 focus:ring-primary-600 shrink-0 mt-0.5"
                        />
                        <span className="text-xs font-bold text-slate-655 leading-relaxed">
                          I agree to complete verification by providing a valid Photo ID within 3 days of registration.
                        </span>
                      </label>

                      <label className="flex items-start gap-3 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={agreePrivacy}
                          onChange={(e) => setAgreePrivacy(e.target.checked)}
                          className="w-5 h-5 rounded border-slate-350 text-primary-600 focus:ring-primary-600 shrink-0 mt-0.5"
                        />
                        <span className="text-xs font-bold text-slate-655 leading-relaxed">
                          I want my contact details and photos to remain discreet and visible only to matches that I manually approve.
                        </span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Error Banner */}
                {error && (
                  <div className="p-3 bg-red-55 border border-red-100 text-red-600 text-xs font-black rounded-xl text-center">
                    ⚠️ {error}
                  </div>
                )}

                {/* Controls buttons */}
                <div className="flex justify-between items-center gap-4 pt-4 border-t border-slate-100 shrink-0">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 font-extrabold text-xs hover:bg-slate-50 transition-colors flex items-center gap-1"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-xs shadow-md flex items-center gap-1.5 ml-auto transition-colors"
                    >
                      Continue <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary-600 to-primary-800 hover:from-primary-700 hover:to-primary-900 text-white font-extrabold text-xs tracking-wider uppercase shadow-md flex items-center gap-1.5 ml-auto transition-all"
                    >
                      Complete Registration <Check className="w-4 h-4" />
                    </button>
                  )}
                </div>

              </form>
            </div>
          ) : (
            /* Success State */
            <div className="text-center py-12 space-y-6">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-inner">
                <Check className="w-10 h-10 stroke-[3]" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-serif font-black text-slate-900">
                  Registration Successful!
                </h3>
                <p className="text-sm text-slate-500 font-bold px-4">
                  Welcome to <strong className="text-primary-600">Remarriage VidhiLikhit</strong>, {fullName || 'Member'}.
                </p>
              </div>

              <p className="text-xs text-slate-655 leading-relaxed max-w-sm mx-auto font-bold bg-orange-50/40 p-4 rounded-2xl border border-orange-100/50">
                To activate matchmaking capabilities, check your inbox to confirm your email. Our moderators will verify your ID credentials and approve your profile within 24 hours.
              </p>

              <button
                onClick={handleClose}
                className="px-8 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-xs tracking-wider uppercase shadow-md transition-all"
              >
                Start Exploring Matches
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

const Homepage = () => {
  const [visitorCount, setVisitorCount] = useState(null);

  useEffect(() => {
    const initVisitors = async () => {
      try {
        const alreadyVisited = sessionStorage.getItem('vl_visited');
        if (!alreadyVisited) {
          const incrementRes = await api.post('/visitors/increment');
          if (incrementRes && incrementRes.success) {
            setVisitorCount(incrementRes.count);
            sessionStorage.setItem('vl_visited', '1');
          }
        } else {
          const getRes = await api.get('/visitors');
          if (getRes && getRes.success) {
            setVisitorCount(getRes.count);
          }
        }
      } catch (err) {
        console.error("Failed to sync visitor count:", err);
      }
    };
    initVisitors();
  }, []);

  return (
    <div className="min-h-screen font-sans text-slate-900 selection:bg-primary-600 selection:text-white relative">
      {/* Elegant backdrop watermark/photo and background color */}
      <div className="absolute inset-0 -z-10 bg-brand-cream pointer-events-none select-none overflow-hidden">
        <img src={HeroBgImg} alt="" className="w-full h-full object-cover fixed opacity-[0.12]" />
      </div>
      {/* Navigation Header */}
      <Header visitorCount={visitorCount} />

      {/* Hero Section */}
      <Hero />

      {/* Featured Book Section */}
      <BookFeaturedSection />

      {/* Success & Milestones Counter */}
      <SuccessMilestones />

      {/* Explore Profiles Section */}
      <ProfileSection />

      {/* PDF Shortlist Section */}
      <PDFShortlist />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Detailed About Legacy */}
      <AboutUs />



      {/* FAQs */}
      <FAQs />

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <a
        href="https://wa.me/918123656445"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-3.5 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:bg-[#1EBE57] hover:-translate-y-1 hover:scale-105 transition-all duration-300 flex items-center justify-center group"
        title="Direct Support on WhatsApp"
      >
        <span className="absolute right-full mr-4 bg-primary-950 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0 whitespace-nowrap pointer-events-none border border-white/10">
          Chat with Helpdesk
        </span>
        <FaWhatsapp className="w-6 h-6" />
      </a>
    </div>
  );
}

export default Homepage;