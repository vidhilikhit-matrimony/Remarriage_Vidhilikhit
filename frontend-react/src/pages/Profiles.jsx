import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Search, SlidersHorizontal, X, MapPin, Briefcase, GraduationCap, ChevronLeft, ChevronRight, User, Heart, Loader2, LogOut, LockOpen, Menu, Shield } from 'lucide-react';
import { getAllProfiles, getMyProfile } from '../services/profileService';
import { logout } from '../redux/slices/authSlice';
import GlobalNotificationPopup from '../components/GlobalNotificationPopup';
import { toast } from 'sonner';
import SubscriptionWarningModal from '../components/SubscriptionWarningModal';
import { getAssetUrl } from '../utils/assetUrl';
const BgImg = getAssetUrl('/assets/hero_wedding.jpg');


// ─── Filter Config ─────────────────────────────────────────────
const FILTER_CONFIG = {
    religion: {
        label: 'Religion',
        options: [
            { value: 'Hindu', label: 'Hindu' },
            { value: 'Buddh', label: 'Buddh' },
            { value: 'Jain', label: 'Jain' },
            { value: 'Sikh', label: 'Sikh' },
            { value: 'Islam', label: 'Islam' },
            { value: 'Christianity', label: 'Christianity' },
            { value: 'Zoroastrianism', label: 'Zoroastrianism' },
            { value: 'Judaism', label: 'Judaism' },
            { value: 'Baháʼí Faith', label: 'Baháʼí Faith' },
            { value: 'Sarna', label: 'Sarna' },
            { value: 'Donyi-Polo', label: 'Donyi-Polo' },
            { value: 'Ayyavazhi', label: 'Ayyavazhi' },
            { value: 'Sanamah', label: 'Sanamah' },
            { value: 'Anim', label: 'Anim' },
            { value: 'Other', label: 'Other' }
        ]
    },
    readyForIntercaste: {
        label: 'Ready for Intercaste Marriage',
        options: [
            { value: 'true', label: 'Yes' },
            { value: 'false', label: 'No' }
        ]
    },
    gender: {
        label: 'Gender',
        options: [
            { value: 'Male', label: 'Male' },
            { value: 'Female', label: 'Female' }
        ]
    },
    maritalStatus: {
        label: 'Marital Status',
        options: [
            { value: 'unmarried', label: 'Unmarried' },
            { value: 'separated', label: 'Separated' },
            { value: 'divorced', label: 'Divorced' },
            { value: 'widow', label: 'Widow / Widower' }
        ]
    },

    createdWithin: {
        label: 'Profile Age',
        options: [
            { value: '15', label: 'Created in last 15 days' }
        ]
    },
    country: {
        label: 'Location',
        options: [
            { value: 'India', label: 'India' },
            { value: 'NRI', label: 'NRI (Abroad)' }
        ]
    }
};

// ─── Skeleton Card ──────────────────────────────────────────────
const SkeletonCard = () => (
    <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden animate-pulse">
        <div className="bg-slate-100 aspect-square w-full" />
        <div className="p-5 flex flex-col gap-4">
            <div className="h-4 bg-slate-200 rounded w-3/4" />
            <div className="h-3 bg-slate-100 rounded w-1/2" />
            <div className="h-3 bg-slate-100 rounded w-2/3" />
            <div className="h-3 bg-slate-100 rounded w-1/3" />
        </div>
    </div>
);

// ─── Profile Card ───────────────────────────────────────────────
const ProfileCard = ({ profile, onClick }) => {
    const photoUrl = profile.photoUrl;
    const age = profile.age;
    const firstName = profile.firstName || 'Unknown';
    const lastName = profile.lastName || '';
    const displayName = profile.isUnlocked ? `${firstName} ${lastName}`.trim() : firstName;
    const profileCode = profile.profileCode || '';
    const caste = profile.caste || '';
    const education = profile.education || '';
    const location = profile.workingPlace || '';
    const maritalStatus = profile.maritalStatus || '';
    const religion = profile.religion || 'Hindu';
    const occupation = profile.occupation || 'Not specified';

    return (
        <div
            onClick={onClick}
            className="group bg-white rounded-3xl border border-slate-100 overflow-hidden flex flex-col hover:shadow-[0_20px_50px_rgba(229,91,104,0.1)] transition-all duration-500 cursor-pointer relative"
        >
            {/* Photo */}
            <div className="relative h-72 bg-slate-100 overflow-hidden">
                {photoUrl ? (
                    <img
                        src={photoUrl}
                        alt={firstName}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-brand-cream/50">
                        <User className="w-16 h-16 text-slate-300" />
                    </div>
                )}

                {/* Elegant dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />

                {/* Profile Code Badge */}
                <div className="absolute top-4 left-4 bg-brand-indigo/90 backdrop-blur-sm text-white text-[9px] font-black px-2.5 py-1 rounded-md tracking-wider shadow-sm z-10">
                    ID: {profileCode}
                </div>

                {/* Lock/Unlock Badge */}
                {profile.isUnlocked && (
                    <div className="absolute top-4 right-4 bg-brand-teal text-white text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm z-10">
                        <LockOpen className="w-3.5 h-3.5" /> Unlocked
                    </div>
                )}

                {/* Name and Basic Title inside photo area like homepage */}
                <div className="absolute bottom-4 left-5 right-5 text-left text-white z-10">
                    <h3 className="font-serif font-extrabold text-xl leading-snug drop-shadow-md truncate">
                        {displayName}
                    </h3>
                    {age && (
                        <p className="text-[10px] font-bold text-brand-yellow drop-shadow-sm uppercase tracking-widest mt-0.5">
                            {age} yrs {caste ? ` • ${caste}` : ''}
                        </p>
                    )}
                </div>
            </div>

            {/* Info Body */}
            <div className="p-5 flex-1 flex flex-col justify-between text-left space-y-4">
                <div className="grid grid-cols-1 gap-2 text-xs font-semibold text-slate-600">
                    
                    {religion && (
                        <div className="flex items-center gap-2 truncate">
                            <Heart className="w-4 h-4 text-brand-rose flex-shrink-0" />
                            <span className="truncate">{religion}</span>
                        </div>
                    )}
                    {occupation && (
                        <div className="flex items-center gap-2 truncate">
                            <Briefcase className="w-4 h-4 text-brand-indigo flex-shrink-0" />
                            <span className="truncate">{occupation}</span>
                        </div>
                    )}
                    {education && (
                        <div className="flex items-center gap-2 truncate">
                            <GraduationCap className="w-4 h-4 text-brand-indigo flex-shrink-0" />
                            <span className="truncate">{education}</span>
                        </div>
                    )}
                    {location && (
                        <div className="flex items-center gap-2 truncate text-slate-500 font-bold">
                            <MapPin className="w-4 h-4 text-brand-rose flex-shrink-0" />
                            <span className="truncate">{location}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// ─── Filter Sidebar ─────────────────────────────────────────────
const FilterSidebar = ({ filters, onChange, onClear, isMobileOpen, onMobileClose, casteInput, setCasteInput }) => {
    const activeCount = Object.values(filters).filter(v => v).length;

    const [minAgeInput, setMinAgeInput] = useState(filters.ageMin || '');
    const [maxAgeInput, setMaxAgeInput] = useState(filters.ageMax || '');

    useEffect(() => {
        setMinAgeInput(filters.ageMin || '');
    }, [filters.ageMin]);

    useEffect(() => {
        setMaxAgeInput(filters.ageMax || '');
    }, [filters.ageMax]);

    const handleMinAgeBlur = () => {
        const val = minAgeInput.trim();
        if (val !== '') {
            const num = parseInt(val, 10);
            if (isNaN(num) || num < 18) {
                onChange('ageMin', '18');
                setMinAgeInput('18');
                toast.error('Minimum age must be 18 or above');
            } else if (filters.ageMax && num > parseInt(filters.ageMax, 10)) {
                onChange('ageMin', filters.ageMax);
                setMinAgeInput(filters.ageMax);
                toast.error('Min age cannot exceed Max age');
            } else {
                onChange('ageMin', val);
            }
        } else {
            onChange('ageMin', '');
        }
    };

    const handleMaxAgeBlur = () => {
        const val = maxAgeInput.trim();
        if (val !== '') {
            const num = parseInt(val, 10);
            if (isNaN(num) || num < 18) {
                onChange('ageMax', '18');
                setMaxAgeInput('18');
                toast.error('Maximum age must be 18 or above');
            } else if (filters.ageMin && num < parseInt(filters.ageMin, 10)) {
                onChange('ageMax', filters.ageMin);
                setMaxAgeInput(filters.ageMin);
                toast.error('Max age cannot be less than Min age');
            } else {
                onChange('ageMax', val);
            }
        } else {
            onChange('ageMax', '');
        }
    };

    const handleMinAgeKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleMinAgeBlur();
        }
    };

    const handleMaxAgeKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleMaxAgeBlur();
        }
    };

    return (
        <>
            {/* Mobile overlay */}
            {isMobileOpen && (
                <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onMobileClose} />
            )}

            <aside className={`
                fixed top-0 left-0 h-full w-72 bg-white text-slate-800 z-50 
                transform transition-transform duration-300 overflow-y-auto
                lg:static lg:transform-none lg:z-auto lg:h-auto lg:rounded-3xl shadow-sm border border-brand-coral/10
                ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                {/* Header */}
                <div className="flex items-center justify-between p-5 sticky top-0 bg-white/90 backdrop-blur z-10 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                        <SlidersHorizontal className="w-5 h-5 text-brand-indigo" />
                        <h2 className="font-serif font-bold text-lg text-slate-900">Filters</h2>
                        {activeCount > 0 && (
                            <span className="bg-brand-rose text-white text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
                                {activeCount}
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        {activeCount > 0 && (
                            <button onClick={onClear} className="text-[10px] uppercase tracking-wider text-slate-500 hover:text-brand-rose font-bold transition-colors">
                                Clear all
                            </button>
                        )}
                        <button onClick={onMobileClose} className="lg:hidden p-1 hover:bg-slate-50 rounded-full text-slate-400 hover:text-brand-rose transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Filter Groups */}
                <div className="p-5 space-y-8">
                    {/* Manual Age Range Inputs */}
                    <div>
                        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                            Age Range
                        </h3>
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="text-xs text-slate-600 font-bold mb-1.5 block">Min Age</label>
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    placeholder="e.g. 18"
                                    value={minAgeInput}
                                    onChange={(e) => {
                                        const cleanVal = e.target.value.replace(/\D/g, '');
                                        setMinAgeInput(cleanVal);
                                    }}
                                    onBlur={handleMinAgeBlur}
                                    onKeyDown={handleMinAgeKeyDown}
                                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:border-brand-indigo outline-none font-semibold text-slate-800"
                                />
                            </div>
                            <div className="flex-1">
                                <label className="text-xs text-slate-600 font-bold mb-1.5 block">Max Age</label>
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    placeholder="e.g. 60"
                                    value={maxAgeInput}
                                    onChange={(e) => {
                                        const cleanVal = e.target.value.replace(/\D/g, '');
                                        setMaxAgeInput(cleanVal);
                                    }}
                                    onBlur={handleMaxAgeBlur}
                                    onKeyDown={handleMaxAgeKeyDown}
                                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:border-brand-indigo outline-none font-semibold text-slate-800"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Religion Dropdown Filter */}
                    <div>
                        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                            Religion
                        </h3>
                        <select
                            value={filters.religion}
                            onChange={(e) => onChange('religion', e.target.value)}
                            className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:border-brand-indigo outline-none font-semibold text-slate-800 cursor-pointer"
                        >
                            <option value="">All Religions</option>
                            {FILTER_CONFIG.religion.options.map(opt => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Caste Text Search with Button */}
                    <div>
                        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                            Caste
                        </h3>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Search caste..."
                                value={casteInput}
                                onChange={(e) => setCasteInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        onChange('caste', casteInput);
                                    }
                                }}
                                className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:border-brand-indigo outline-none font-semibold text-slate-800"
                            />
                            <button
                                onClick={() => onChange('caste', casteInput)}
                                className="px-3 py-2 bg-brand-indigo hover:bg-brand-rose text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
                            >
                                Search
                            </button>
                        </div>
                    </div>

                    {Object.entries(FILTER_CONFIG).map(([key, config]) => {
                        if (key === 'religion') return null;
                        return (
                            <div key={key}>
                                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                                    {config.label}
                                </h3>
                                <div className="space-y-1">
                                    {config.options.map(opt => (
                                        <label
                                            key={opt.value}
                                            className="flex items-center gap-3 cursor-pointer group/item py-2 px-2 hover:bg-slate-50 rounded-xl transition-colors"
                                        >
                                            <input
                                                type="radio"
                                                name={key}
                                                checked={filters[key] === opt.value}
                                                onChange={() => onChange(key, filters[key] === opt.value ? '' : opt.value)}
                                                className="w-4 h-4 text-brand-indigo focus:ring-brand-indigo border-slate-300 bg-white cursor-pointer"
                                            />
                                            <span className="text-xs font-bold text-slate-700 group-hover/item:text-brand-indigo transition-colors">
                                                {opt.label}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </aside>
        </>
    );
};

// ─── Pagination ─────────────────────────────────────────────────
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;

    const getPages = () => {
        const pages = [];
        const start = Math.max(1, currentPage - 2);
        const end = Math.min(totalPages, currentPage + 2);
        for (let i = start; i <= end; i++) pages.push(i);
        return pages;
    };

    const handlePageChange = (page) => {
        onPageChange(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="flex items-center justify-center gap-2 mt-8">
            <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-xl border border-slate-200 disabled:opacity-40 hover:bg-slate-50 hover:text-brand-indigo transition-colors"
            >
                <ChevronLeft className="w-5 h-5" />
            </button>

            {getPages().map(page => (
                <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-10 h-10 rounded-xl font-bold text-sm transition-all ${page === currentPage
                        ? 'bg-brand-indigo text-white shadow-md'
                        : 'border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-brand-indigo'
                        }`}
                >
                    {page}
                </button>
            ))}

            <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-xl border border-slate-200 disabled:opacity-40 hover:bg-slate-50 hover:text-brand-indigo transition-colors"
            >
                <ChevronRight className="w-5 h-5" />
            </button>
        </div>
    );
};

// ─── Main Profiles Page ─────────────────────────────────────────
const getInitialFilters = () => {
    const saved = sessionStorage.getItem('profilesFilters');
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (e) { }
    }
    return {
        search: '',
        religion: '',
        caste: '',
        readyForIntercaste: '',
        gender: '',
        ageMin: '',
        ageMax: '',
        maritalStatus: '',
        createdWithin: '',
        workingPlace: ''
    };
};

const getInitialPage = () => {
    const saved = sessionStorage.getItem('profilesPage');
    if (saved) return Number(saved);
    return 1;
};

const Profiles = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user, sessionSeed } = useSelector((state) => state.auth);
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [hasProfile, setHasProfile] = useState(false);

    // Initialize state from sessionStorage
    const initialFilters = getInitialFilters();
    const [page, setPage] = useState(getInitialPage);
    const [searchInput, setSearchInput] = useState(initialFilters.search || '');
    const [casteInput, setCasteInput] = useState(initialFilters.caste || '');
    const [filters, setFilters] = useState(initialFilters);

    useEffect(() => {
        sessionStorage.setItem('profilesFilters', JSON.stringify(filters));
    }, [filters]);

    useEffect(() => {
        sessionStorage.setItem('profilesPage', page.toString());
    }, [page]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setFilters(prev => {
                if (prev.search !== searchInput) {
                    setPage(1);
                    return { ...prev, search: searchInput };
                }
                return prev;
            });
        }, 500);
        return () => clearTimeout(timer);
    }, [searchInput]);

    // Check if user already has a profile
    useEffect(() => {
        const checkProfile = async () => {
            try {
                const res = await getMyProfile();
                if (res.success && res.data) setHasProfile(true);
            } catch { /* no profile */ }
        };
        checkProfile();
    }, []);

    const fetchProfiles = useCallback(async () => {
        setLoading(true);
        try {
            const response = await getAllProfiles({
                ...filters,
                page,
                limit: 12,
                seed: sessionSeed
            });
            if (response.success) {
                setProfiles(response.data.profiles);
                setTotal(response.data.total);
                setTotalPages(response.data.totalPages);
            }
        } catch (error) {
            toast.error(error.message || 'Failed to load profiles');
        } finally {
            setLoading(false);
        }
    }, [filters, page]);

    useEffect(() => {
        fetchProfiles();
    }, [fetchProfiles]);

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setPage(1); // Reset to first page
    };

    const clearFilters = () => {
        setSearchInput('');
        setCasteInput('');
        setFilters({
            search: '',
            religion: '',
            caste: '',
            readyForIntercaste: '',
            gender: '',
            ageMin: '',
            ageMax: '',
            maritalStatus: '',
            createdWithin: '',
            workingPlace: ''
        });
        setPage(1);
    };

    const activeFilterCount = Object.entries(filters).filter(([k, v]) => v && k !== 'search').length;

    const handleLogout = () => {
        sessionStorage.removeItem('profilesFilters');
        sessionStorage.removeItem('profilesPage');
        dispatch(logout());
        navigate('/');
    };

    return (
        <div className="min-h-screen border-t border-slate-100 pt-0 relative">
            <GlobalNotificationPopup />
            {/* Elegant backdrop watermark/photo and background color */}
            <div className="absolute inset-0 -z-10 bg-brand-cream pointer-events-none select-none overflow-hidden">
                <img src={BgImg} alt="" className="w-full h-full object-cover fixed opacity-[0.12]" />
            </div>
            {/* Top Bar */}
            <div className="sticky top-0 z-30 shadow-sm bg-brand-cream/95 backdrop-blur-md border-b border-slate-200/50 relative">
                {/* Header background photo watermark */}
                <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.08] select-none">
                    <img src={BgImg} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate('/')}
                            className="text-brand-indigo hover:text-brand-rose transition-colors font-serif font-black tracking-tight text-[26px]"
                        >
                            VidhiLikhit
                        </button>
                    </div>

                    <div className="flex items-center gap-3">

                        {/* Mobile filter toggle */}
                        <button
                            onClick={() => setMobileFilterOpen(true)}
                            className="lg:hidden btn btn-outline flex items-center gap-2 text-sm relative border-slate-200 text-slate-600 hover:bg-slate-50"
                        >
                            <SlidersHorizontal className="w-4 h-4" />
                            Filters
                            {activeFilterCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-brand-rose text-white text-[10px] font-black rounded-full w-4 h-4 flex items-center justify-center">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>

                        {/* Disabled Unlocked Profiles button for now
                        {user && (
                            <button
                                onClick={() => navigate('/unlocked-profiles')}
                                className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 border border-brand-teal text-brand-teal hover:bg-brand-teal/5 transition-colors"
                                title="View profiles you have unlocked"
                            >
                                <LockOpen className="w-3.5 h-3.5" /> Unlocked Profiles
                            </button>
                        )}
                        */}

                        <button
                            onClick={() => navigate('/create-profile')}
                            className="hidden sm:block px-5 py-2.5 rounded-xl bg-brand-indigo hover:bg-brand-rose text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
                        >
                            {hasProfile ? '✎ Edit Profile' : '+ Create Profile'}
                        </button>

                        {/* Disabled subscription actions for now
                        {!user?.isAdmin && (
                            user?.subscriptionStatus === 'active' && user?.remainingViews > 0 ? (
                                <div className="hidden md:flex items-center px-3 py-1.5 bg-brand-coral/10 rounded-full text-xs font-bold text-brand-rose">
                                    <span className="font-black mr-1">{user.remainingViews}</span> Unlocks Left
                                </div>
                            ) : (
                                <button
                                    onClick={() => navigate('/payment')}
                                    className="hidden md:flex items-center px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border border-brand-indigo text-brand-indigo hover:bg-brand-indigo/5 transition-colors"
                                >
                                    {user?.subscriptionStatus === 'active' && user?.remainingViews === 0 ? 'Renew Subscription' : 'Buy Subscription'}
                                </button>
                            )
                        )}
                        */}

                        <div className="h-6 w-px bg-slate-200 mx-2 hidden sm:block"></div>

                        <div className="hidden sm:flex items-center gap-3">
                            {user?.photoUrl ? (
                                <img
                                    src={user.photoUrl}
                                    alt={user.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : (user.name || user.email?.split('@')[0] || 'User')}
                                    className="w-8 h-8 rounded-full object-cover border border-slate-200 cursor-pointer"
                                    onClick={() => navigate(hasProfile ? '/profile/me' : '/create-profile')}
                                    title={user.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : (user.name || user.email?.split('@')[0] || 'User')}
                                />
                            ) : (
                                <div
                                    className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs cursor-pointer"
                                    title={user?.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : (user?.name || user?.email?.split('@')[0] || 'User')}
                                >
                                    {(user?.firstName || user?.name || user?.email || 'U').charAt(0).toUpperCase()}
                                </div>
                            )}
                            <button
                                onClick={() => setShowLogoutModal(true)}
                                className="text-slate-500 hover:text-red-600 transition-colors p-1"
                                title="Logout"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Mobile Menu Toggle */}
                        <div className="sm:hidden flex items-center">
                            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-600 hover:text-brand-rose transition-colors">
                                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Dropdown Menu */}
                {mobileMenuOpen && (
                    <div className="sm:hidden absolute w-full left-0 top-full bg-white shadow-xl rounded-b-3xl animate-in slide-in-from-top-2 fade-in duration-300 z-40 border-t border-slate-100 overflow-hidden">
                        <div className="px-5 py-6">
                            {/* User Header */}
                            {user && (
                                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                                    {user?.photoUrl ? (
                                        <img src={user.photoUrl} alt="User" className="w-14 h-14 rounded-full object-cover border-2 border-indigo-100 shadow-sm" />
                                    ) : (
                                        <div className="w-14 h-14 rounded-[20px] bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-2xl shadow-inner border border-white">
                                            {(user?.firstName || user?.name || user?.email || 'U')[0].toUpperCase()}
                                        </div>
                                    )}
                                    <div className="flex-1">
                                        <p className="font-extrabold text-slate-900 text-xl leading-tight tracking-tight">
                                            {user?.firstName
                                                ? `${user.firstName} ${user.lastName || ''}`.trim()
                                                : (user?.name || user?.lastName || user?.email?.split('@')[0] || 'User')}
                                        </p>
                                        <div className="inline-flex items-center mt-1.5 px-2.5 py-0.5 rounded-md bg-slate-100">
                                            <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">
                                                {!user?.isAdmin ? (user?.subscriptionStatus === 'active' ? 'Premium Member' : 'Free Member') : 'Admin'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Menu Links */}
                            <div className="space-y-2 pb-2">
                                {user && (
                                    <button onClick={() => { setMobileMenuOpen(false); navigate(hasProfile ? '/profile/me' : '/create-profile'); }} className="flex items-center gap-4 w-full text-left font-bold text-slate-700 py-3.5 px-4 rounded-2xl hover:bg-slate-50 transition-all duration-200 active:scale-[0.98] group">
                                        <div className="bg-indigo-50 p-2.5 rounded-xl text-brand-indigo group-hover:bg-brand-indigo group-hover:text-white transition-colors duration-300">
                                            <User className="w-5 h-5" />
                                        </div>
                                        <span className="text-[15px]">{hasProfile ? 'My Profile Details' : 'Create Profile'}</span>
                                    </button>
                                )}
                                {/* Disabled unlocked profiles option in mobile menu for now
                                {user && (
                                    <button onClick={() => { setMobileMenuOpen(false); navigate('/unlocked-profiles'); }} className="flex items-center gap-4 w-full text-left font-bold text-slate-700 py-3.5 px-4 rounded-2xl hover:bg-slate-50 transition-all duration-200 active:scale-[0.98] group">
                                        <div className="bg-emerald-50 p-2.5 rounded-xl text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                                            <LockOpen className="w-5 h-5" />
                                        </div>
                                        <span className="text-[15px]">Unlocked Profiles</span>
                                    </button>
                                )}
                                */}
                                {/* Disabled subscription options in mobile menu for now
                                {!user?.isAdmin && (
                                    <button onClick={() => { setMobileMenuOpen(false); navigate('/payment'); }} className="flex items-center gap-4 w-full text-left font-bold text-slate-700 py-3.5 px-4 rounded-2xl hover:bg-slate-50 transition-all duration-200 active:scale-[0.98] group">
                                        <div className="bg-amber-50 p-2.5 rounded-xl text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                                            <Shield className="w-5 h-5" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[15px]">{user?.subscriptionStatus === 'active' && user?.remainingViews === 0 ? 'Renew Subscription' : (user?.subscriptionStatus === 'active' ? 'Subscription Active' : 'Buy Subscription')}</span>
                                            {user?.subscriptionStatus === 'active' && user?.remainingViews > 0 && (
                                                <span className="text-[11px] text-brand-indigo mt-0.5 uppercase tracking-wider font-extrabold">{user.remainingViews} unlocks remaining</span>
                                            )}
                                        </div>
                                    </button>
                                )}
                                */}
                            </div>

                            <div className="pt-5 mt-2 border-t border-slate-100">
                                <button onClick={() => { setMobileMenuOpen(false); setShowLogoutModal(true); }} className="flex items-center justify-center gap-3 w-full font-bold text-rose-600 py-4 px-4 rounded-2xl bg-rose-50 hover:bg-rose-100 transition-all duration-200 active:scale-[0.98] border border-rose-100">
                                    <LogOut className="w-5 h-5" />
                                    <span className="text-[15px] tracking-wide uppercase">Log Out</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 py-6">
                <div className="flex gap-6">
                    {/* Sidebar Filters (handles both desktop & mobile) */}
                    <FilterSidebar
                        filters={filters}
                        onChange={handleFilterChange}
                        onClear={clearFilters}
                        isMobileOpen={mobileFilterOpen}
                        onMobileClose={() => setMobileFilterOpen(false)}
                        casteInput={casteInput}
                        setCasteInput={setCasteInput}
                    />

                    {/* Profile Grid */}
                    <div className="flex-1 min-w-0">
                        {/* Search Bar */}
                        <div className="mb-6 relative">
                            <input
                                type="text"
                                placeholder="Search by Profile ID or Name..."
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white border border-slate-200 focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/20 outline-none text-slate-800 font-semibold shadow-sm transition-all"
                            />
                            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                            {searchInput && (
                                <button
                                    onClick={() => {
                                        setSearchInput('');
                                        handleFilterChange('search', '');
                                    }}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-rose p-1 bg-slate-50 hover:bg-slate-100 rounded-full transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        {/* Active Filters */}
                        {activeFilterCount > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                                {Object.entries(filters).map(([key, value]) => {
                                    if (!value || key === 'search') return null;
                                    const config = FILTER_CONFIG[key];
                                    const option = config?.options.find(o => o.value === value);
                                    return (
                                        <span
                                            key={key}
                                            className="inline-flex items-center gap-1 px-3 py-1 bg-brand-indigo/10 text-brand-indigo rounded-full text-xs font-bold uppercase tracking-wider"
                                        >
                                            {config?.label || (key === 'caste' ? 'Caste' : key)}: {option?.label || value}
                                            <button
                                                onClick={() => {
                                                    handleFilterChange(key, '');
                                                    if (key === 'caste') setCasteInput('');
                                                }}
                                                className="hover:text-brand-rose ml-1 transition-colors"
                                            >
                                                <X className="w-3.5 h-3.5" />
                                            </button>
                                        </span>
                                    );
                                })}
                            </div>
                        )}

                        {/* Grid */}
                        {loading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {Array.from({ length: 10 }).map((_, i) => (
                                    <SkeletonCard key={i} />
                                ))}
                            </div>
                        ) : profiles.length === 0 ? (
                            <div className="text-center py-20">
                                <User className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                                <h3 className="text-xl font-serif font-bold text-slate-900 mb-2">
                                    No profiles found
                                </h3>
                                <p className="text-slate-500 mb-4">
                                    {activeFilterCount > 0
                                        ? 'Try adjusting your filters to see more results.'
                                        : 'Be the first to create a profile!'}
                                </p>
                                {activeFilterCount > 0 && (
                                    <button onClick={clearFilters} className="btn btn-outline border-brand-indigo text-brand-indigo hover:bg-brand-indigo/10">
                                        Clear Filters
                                    </button>
                                )}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {profiles.map(profile => (
                                    <ProfileCard
                                        key={profile._id}
                                        profile={profile}
                                        onClick={() => navigate(`/profile/${profile._id}`)}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        <Pagination
                            currentPage={page}
                            totalPages={totalPages}
                            onPageChange={setPage}
                        />
                    </div>
                </div>
            </div>

            {showLogoutModal && (
                <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex flex-col items-center justify-start pt-10 animate-in fade-in duration-200" onClick={() => setShowLogoutModal(false)}>
                    <div className="bg-white rounded-3xl p-6 w-11/12 max-w-md shadow-2xl border border-slate-100 mx-auto mt-20 sm:mt-0" onClick={(e) => e.stopPropagation()}>
                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-8">
                            <div className="w-12 h-12 shrink-0 bg-brand-rose/10 rounded-2xl flex items-center justify-center">
                                <LogOut className="w-6 h-6 text-brand-rose" />
                            </div>
                            <div className="flex-1 text-center sm:text-left mt-1">
                                <h2 className="text-xl font-serif font-bold text-slate-900 mb-1">
                                    Confirm Logout
                                </h2>
                                <p className="text-sm font-medium text-slate-500">
                                    Are you sure you want to log out of your account?
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 justify-end w-full">
                            <button onClick={() => setShowLogoutModal(false)} className="px-5 py-2.5 w-full sm:w-auto rounded-xl text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-100 hover:bg-slate-200 transition-colors">Cancel</button>
                            <button onClick={handleLogout} className="px-5 py-2.5 w-full sm:w-auto rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-brand-rose hover:bg-rose-600 transition-colors shadow-md shadow-brand-rose/20">Log Out</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profiles;
