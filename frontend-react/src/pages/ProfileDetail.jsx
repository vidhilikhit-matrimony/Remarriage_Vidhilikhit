import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { getAssetUrl } from '../utils/assetUrl';
import {
    ArrowLeft, Heart, MapPin, Briefcase, GraduationCap, Calendar, Ruler,
    Phone, Mail, Users, Star, Clock, Shield, Edit3, User, Loader2, Lock, LogOut,
    ChevronLeft, ChevronRight, FileText, Download, LayoutDashboard, CheckCircle, AlertCircle, X
} from 'lucide-react';
import { logout, updateUser } from '../redux/slices/authSlice';
import { getProfileById, unlockProfile, deleteProfile } from '../services/profileService';
import { useConfirm } from '../components/ConfirmContext';
const BgImg = getAssetUrl('/assets/hero_wedding.jpg');


const DetailRow = ({ icon: Icon, label, value, iconColor = 'text-brand-indigo', className = '' }) => {
    if (!value || value === 'N/A') return null;
    return (
        <div className={`flex items-start gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors ${className}`}>
            <div className={`p-2.5 rounded-xl bg-slate-50 shadow-sm flex-shrink-0 ${iconColor}`}>
                <Icon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center">
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-0.5">{label}</p>
                <p className="text-sm text-slate-900 font-semibold whitespace-pre-wrap break-words">{value}</p>
            </div>
        </div>
    );
};

// ─── Section Component ──────────────────────────────────────────
const Section = ({ title, children, icon: Icon, iconColor = 'text-slate-400' }) => (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden mb-6 transition-all hover:shadow-[0_20px_50px_rgba(229,91,104,0.05)]">
        <div className="px-6 py-5 border-b border-slate-50 bg-white flex items-center gap-3">
            {Icon && <Icon className={`w-5 h-5 ${iconColor}`} />}
            <h3 className="text-lg font-serif font-black text-slate-900 tracking-tight">
                {title}
            </h3>
        </div>
        <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
            {children}
        </div>
    </div>
);

// ─── Loading Skeleton ───────────────────────────────────────────
const DetailSkeleton = () => (
    <div className="min-h-screen bg-brand-cream">
        <div className="h-48 md:h-64 bg-slate-200 animate-pulse" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10 pb-20">
            <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-1/3 lg:w-1/4 animate-pulse">
                    <div className="aspect-[4/5] bg-slate-300 rounded-3xl border-4 border-white shadow-xl" />
                    <div className="h-4 bg-slate-200 rounded mt-4 w-1/2 mx-auto" />
                </div>
                <div className="w-full md:w-2/3 lg:w-3/4 pt-8 md:pt-24 space-y-6 animate-pulse">
                    <div className="h-10 bg-slate-200 rounded w-1/2" />
                    <div className="h-6 bg-slate-200 rounded w-1/4" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                        <div className="h-24 bg-slate-200 rounded-3xl" />
                        <div className="h-24 bg-slate-200 rounded-3xl" />
                    </div>
                </div>
            </div>
        </div>
    </div>
);

// ─── Main Component ─────────────────────────────────────────────
const ProfileDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedPhoto, setSelectedPhoto] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
    const confirm = useConfirm();

    const handleUnlock = async () => {
        const confirmUnlock = await confirm("Are you sure you want to unlock this profile? This will consume 1 view from your subscription.");
        if (!confirmUnlock) return;

        try {
            const response = await unlockProfile(id);
            if (response.success) {
                toast.success('Profile unlocked successfully!');
                setProfile(response.data);

                // Update the Redux store with the new remainingViews count
                if (response.remainingViews !== undefined) {
                    dispatch(updateUser({ remainingViews: response.remainingViews }));
                }
            } else {
                if (response.message?.toLowerCase().includes('upgrade') || response.message?.toLowerCase().includes('plan')) {
                    toast.error(response.message);
                    navigate('/payment');
                } else {
                    toast.error(response.message || 'Failed to unlock profile');
                }
            }
        } catch (error) {
            toast.error(error.message || 'Failed to unlock profile');
            if (error.status === 403) {
                navigate('/payment');
            }
        }
    };

    const handleDelete = async () => {
        const confirmDelete = await confirm({
            message: 'Are you sure you want to delete your profile? This action will permanently delete your account and all associated data.',
            type: 'danger'
        });
        if (!confirmDelete) {
            return;
        }

        setIsDeleting(true);
        try {
            const response = await deleteProfile(profile._id);
            if (response.success) {
                toast.success(response.message || 'Profile and account deleted successfully');
                if (isOwner) {
                    dispatch(logout());
                    navigate('/');
                } else {
                    navigate('/admin');
                }
            } else {
                toast.error(response.message || 'Failed to delete profile');
            }
        } catch (error) {
            toast.error(error.message || 'Failed to delete profile');
        } finally {
            setIsDeleting(false);
        }
    };

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await getProfileById(id);
                if (response.success) {
                    setProfile(response.data);
                } else {
                    toast.error('Failed to load profile');
                    navigate('/profiles');
                }
            } catch (error) {
                toast.error(error.message || 'Profile not found');
                navigate('/profiles');
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [id, navigate]);

    const handleDownloadPdf = async () => {
        setIsDownloading(true);
        try {
            const token = localStorage.getItem('accessToken');
            if (!token) {
                toast.error('Please login to download PDF');
                navigate('/login');
                return;
            }

            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/profiles/${id}/pdf`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to download PDF');
            }

            const blob = await response.blob();
            const pdfBlob = new Blob([blob], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(pdfBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Profile_${profile.profileCode}.pdf`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            toast.success('PDF downloaded successfully');
        } catch (error) {
            console.error('Download error:', error);
            toast.error(error.message || 'Failed to download PDF');
        } finally {
            setIsDownloading(false);
        }
    };

    if (loading) return <DetailSkeleton />;
    if (!profile) return null;

    const isUnlocked = profile.isUnlocked;
    const photos = profile.photos?.length > 0 ? profile.photos : null;
    const profilePic = profile.photoUrl || (photos && photos[0]?.url);
    const galleryPhoto = (photos && photos[selectedPhoto]?.url) || profile.photoUrl;

    const ageDisplay = profile.age ? `${profile.age} years` : null;
    const dobDisplay = profile.dateOfBirth
        ? new Date(profile.dateOfBirth).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
        : null;

    const genderCode = profile.profileCode?.[3]?.toLowerCase();
    const genderDisplay = genderCode === 'm' ? 'Male' : genderCode === 'f' ? 'Female' : null;

    const isOwner = user && profile.userId === user.id;

    return (
        <div className="min-h-screen pb-20 relative">
            {/* Elegant backdrop watermark/photo and background color */}
            <div className="absolute inset-0 -z-10 bg-brand-cream pointer-events-none select-none overflow-hidden">
                <img src={BgImg} alt="" className="w-full h-full object-cover fixed opacity-[0.12]" />
            </div>
            {/* ─── Top Navigation Bar ─── */}
            <div className="sticky top-0 z-40 bg-brand-cream/95 backdrop-blur-md shadow-sm border-b border-slate-200/50 overflow-hidden relative">
                {/* Navigation background photo watermark */}
                <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.08] select-none">
                    <img src={BgImg} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => {
                                if (window.history.length > 2) {
                                    navigate(-1);
                                } else {
                                    navigate('/profiles');
                                }
                            }}
                            className="flex items-center gap-2 text-slate-500 hover:text-brand-rose transition-colors font-bold text-xs uppercase tracking-wider group"
                        >
                            <div className="p-1.5 rounded-full bg-slate-50 group-hover:bg-brand-rose/10 transition-colors">
                                <ArrowLeft className="w-4 h-4" />
                            </div>
                            <span className="hidden sm:inline">Back</span>
                        </button>

                        {user?.role === 'admin' && (
                            <button
                                onClick={() => navigate('/admin')}
                                className="flex items-center gap-2 text-slate-500 hover:text-brand-indigo transition-colors font-bold text-xs uppercase tracking-wider group border-l border-slate-200 pl-4"
                            >
                                <div className="p-1.5 rounded-full bg-slate-50 group-hover:bg-brand-indigo/10 transition-colors">
                                    <LayoutDashboard className="w-4 h-4" />
                                </div>
                                <span className="hidden sm:inline">Dashboard</span>
                            </button>
                        )}
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4">
                        {/* Profile Code Badge */}
                        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-brand-coral/10 rounded-full">
                            <span className="text-[10px] text-brand-rose font-black tracking-widest uppercase">ID</span>
                            <span className="text-sm text-brand-rose font-bold tracking-wide">{profile.profileCode}</span>
                        </div>

                        {/* Download PDF Button */}
                        {(isUnlocked || isOwner || user?.role === 'admin') && (
                            <button
                                onClick={handleDownloadPdf}
                                disabled={isDownloading}
                                className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[10px] uppercase tracking-wider font-bold text-slate-600 hover:text-brand-indigo hover:bg-white hover:border-brand-indigo transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Download Biodata"
                            >
                                {isDownloading ? <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-indigo" /> : <Download className="w-3.5 h-3.5" />}
                                <span className="hidden sm:inline">{isDownloading ? 'Generating...' : 'Download PDF'}</span>
                            </button>
                        )}

                        {/* Unlocks Remaining or Renew Button - Commented out for now
                        <div className="hidden md:flex flex-col items-end">
                            {user?.remainingViews > 0 ? (
                                <>
                                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Remaining</span>
                                    <div className="flex items-center gap-1.5 text-sm font-medium text-slate-900">
                                        <Shield className="w-3.5 h-3.5 text-brand-teal" />
                                        <span><span className="font-bold text-brand-teal">{user.remainingViews}</span> Unlocks</span>
                                    </div>
                                </>
                            ) : (
                                <button
                                    onClick={() => navigate('/payment')}
                                    className="px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider border border-brand-indigo text-brand-indigo hover:bg-brand-indigo/5 transition-colors"
                                >
                                    {user?.subscriptionStatus === 'active' && user?.remainingViews === 0 ? 'Renew Subscription' : 'Buy Subscription'}
                                </button>
                            )}
                        </div>
                        */}

                        <div className="w-px h-8 bg-slate-200 hidden sm:block mx-1"></div>

                        {/* User Interaction */}
                        <div className="flex items-center gap-2">
                            {user?.photoUrl ? (
                                <img
                                    src={user.photoUrl}
                                    alt={user.firstName || user.lastName}
                                    className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-sm cursor-pointer hover:border-brand-indigo/30 transition-colors"
                                    onClick={() => navigate('/profile/me')}
                                />
                            ) : (
                                <div
                                    className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-indigo to-brand-rose text-white flex items-center justify-center font-bold text-sm shadow-sm cursor-pointer hover:opacity-90 transition-opacity"
                                    onClick={() => navigate('/profile/me')}
                                >
                                    {(user?.firstName || user?.lastName || 'U').charAt(0).toUpperCase()}
                                </div>
                            )}
                            <button
                                onClick={() => { dispatch(logout()); navigate('/'); }}
                                className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-colors"
                                title="Logout"
                            >
                                <LogOut className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* ─── Hero Banner ─── */}
            <div className="relative overflow-hidden">
                {/* Remarriage photo background in detail page hero banner */}
                <div className="absolute inset-0 h-48 md:h-64 overflow-hidden bg-brand-cream">
                    <img src={BgImg} alt="Matrimony Background" className="w-full h-full object-cover opacity-25" />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-cream/40 to-brand-cream"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-20 md:pt-32 pb-8">
                    <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-center md:items-end">

                        {/* Profile Photo Avatar */}
                        <div className="relative group w-40 h-40 md:w-56 md:h-56 flex-shrink-0 z-10 transition-transform duration-300 hover:scale-[1.02]">
                            <div className="absolute inset-0 bg-white rounded-[2rem] md:rounded-[2.5rem] rotate-3 opacity-50 group-hover:rotate-6 transition-transform duration-300 shadow-sm border border-slate-100"></div>
                            <div className="absolute inset-0 bg-white rounded-[2rem] md:rounded-[2.5rem] -rotate-3 opacity-50 group-hover:-rotate-6 transition-transform duration-300 shadow-sm border border-slate-100"></div>

                            <div
                                className={`relative w-full h-full rounded-[2rem] md:rounded-[2.5rem] border-[6px] border-white shadow-xl overflow-hidden bg-slate-50 ${profilePic ? 'cursor-pointer' : ''}`}
                                onClick={() => {
                                    if (profilePic) {
                                        setSelectedPhoto(0);
                                        setIsPhotoModalOpen(true);
                                    }
                                }}
                            >
                                {profilePic ? (
                                    <div className="group/img w-full h-full relative">
                                        <img
                                            src={profilePic}
                                            alt={profile.firstName}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <span className="text-white text-sm font-medium bg-black/50 px-3 py-1.5 rounded-full backdrop-blur-sm">View Photo</span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50">
                                        <User className="w-16 md:w-20 h-16 md:h-20 text-slate-200" />
                                    </div>
                                )}

                                {/* Lock Status overlay on photo */}
                                <div className="absolute top-3 right-3 md:top-4 md:right-4 z-20">
                                    {isUnlocked ? (
                                        <div className="bg-brand-teal/90 text-white p-1.5 md:p-2 rounded-xl backdrop-blur-md shadow-lg" title="Profile Unlocked">
                                            <Shield className="w-4 h-4 md:w-5 md:h-5" />
                                        </div>
                                    ) : (
                                        <div className="bg-brand-rose/90 text-white p-1.5 md:p-2 rounded-xl backdrop-blur-md shadow-lg" title="Profile Locked">
                                            <Lock className="w-4 h-4 md:w-5 md:h-5" />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Basic Info (Hero Content) */}
                        <div className="flex-1 text-center md:text-left pt-4 md:pt-0 md:pb-4 z-10">
                            <div className="sm:hidden mb-2 inline-flex items-center gap-1.5 px-3 py-1 bg-brand-coral/10 text-brand-rose rounded-full text-[10px] font-black uppercase tracking-widest">
                                {profile.profileCode}
                            </div>

                            <h1 className="text-3xl md:text-5xl font-serif font-black text-slate-900 tracking-tight mb-2">
                                {(isUnlocked || isOwner)
                                    ? `${profile.firstName} ${profile.lastName || ''}`.trim()
                                    : profile.firstName}
                            </h1>

                            <p className="text-slate-500 text-lg md:text-xl font-bold mb-6">
                                {profile.education && <span>{profile.education}</span>}
                                {profile.education && profile.occupation && <span className="mx-2 text-slate-300">•</span>}
                                {profile.occupation && <span>{profile.occupation}</span>}
                            </p>

                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                                {ageDisplay && (
                                    <div className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-slate-700 font-bold shadow-sm">
                                        <Calendar className="w-4 h-4 text-brand-indigo" />
                                        {ageDisplay}
                                    </div>
                                )}
                                {profile.height && (
                                    <div className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-slate-700 font-bold shadow-sm">
                                        <Ruler className="w-4 h-4 text-brand-teal" />
                                        {profile.height}
                                    </div>
                                )}
                                {profile.maritalStatus && (
                                    <div className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-slate-700 font-bold shadow-sm capitalize">
                                        <Heart className="w-4 h-4 text-brand-rose" />
                                        {profile.maritalStatus}
                                    </div>
                                )}
                                {profile.workingPlace && profile.workingPlace !== 'N/A' && (
                                    <div className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-slate-700 font-bold shadow-sm">
                                        <MapPin className="w-4 h-4 text-brand-indigo" />
                                        {profile.workingPlace}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ─── Main Content Grid ─── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">

                {/* Owner Actions & Dashboard Banner / Admin Controls */}
                {(isOwner || user?.role === 'admin') && (
                    <div className="mb-8 p-1 rounded-3xl bg-brand-rose shadow-xl overflow-hidden">
                        <div className="bg-brand-cream rounded-[20px] p-5 md:p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                            {/* Decorative background element */}
                            <div className="absolute right-0 top-0 w-64 h-64 bg-brand-rose/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>

                            <div className="relative z-10 w-full md:w-auto">
                                <h2 className="text-2xl font-serif font-black text-slate-900 mb-1">
                                    {isOwner ? "My Profile Dashboard" : "Admin Profile Controls"}
                                </h2>
                                <p className="text-slate-600 text-sm font-medium">
                                    {isOwner ? "Manage your profile visibility and settings" : "Admin actions for managing this user profile"}
                                </p>

                                <div className="flex flex-wrap items-center gap-4 mt-4">
                                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-100 rounded-lg shadow-sm">
                                        <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Status:</span>
                                        {profile.isActive ? <span className="text-sm font-bold text-brand-teal flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" /> Active</span> : <span className="text-sm font-bold text-brand-rose flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> Inactive</span>}
                                    </div>
                                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-100 rounded-lg shadow-sm">
                                        <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Visible:</span>
                                        {profile.isPublished ? <span className="text-sm font-bold text-brand-teal flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" /> Yes</span> : <span className="text-sm font-bold text-brand-rose flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> Pending</span>}
                                    </div>
                                </div>
                            </div>

                            <div className="flex w-full md:w-auto gap-3 relative z-10">
                                {isOwner && (
                                    <button
                                        onClick={() => navigate('/create-profile')}
                                        className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-brand-indigo hover:bg-slate-800 text-white rounded-xl text-xs uppercase tracking-wider font-bold transition-all shadow-md hover:shadow-lg"
                                    >
                                        <Edit3 className="w-4 h-4" /> Edit Profile
                                    </button>
                                )}
                                <button
                                    onClick={handleDelete}
                                    disabled={isDeleting}
                                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-rose-50 hover:bg-rose-100 text-brand-rose rounded-xl text-xs uppercase tracking-wider font-bold transition-all disabled:opacity-50"
                                >
                                    {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogOut className="w-4 h-4" />}
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

                    {/* Left Sidebar (Gallery & Expectations) */}
                    <div className="lg:col-span-4 space-y-8">

                        {/* More Photos Gallery */}
                        {photos && photos.length > 1 && (
                            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-serif font-black text-slate-900">Photo Gallery</h3>
                                    <span className="text-[10px] uppercase font-black px-2 py-1 bg-slate-100 text-slate-500 rounded-md">
                                        {photos.length} photos
                                    </span>
                                </div>
                                <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-3">
                                    {photos.map((p, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => {
                                                setSelectedPhoto(idx);
                                                setIsPhotoModalOpen(true);
                                            }}
                                            className={`relative aspect-square rounded-xl overflow-hidden transition-all duration-200 group ${selectedPhoto === idx
                                                ? 'ring-4 ring-brand-indigo ring-offset-2 scale-[0.98]'
                                                : 'hover:opacity-90 hover:ring-2 hover:ring-slate-300 hover:scale-105'}`}
                                        >
                                            <img src={p.url} alt={`Photo ${idx + 1}`} className="w-full h-full object-cover" />
                                            {selectedPhoto !== idx && (
                                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300"></div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}



                        {/* Profile Locked Banner (Sidebar for Desktop) - Commented out for now
                        {!isUnlocked && (
                            <div className="bg-white rounded-3xl border border-brand-rose/20 p-6 shadow-xl relative overflow-hidden text-center sm:text-left flex flex-col items-center sm:items-start">
                                <div className="absolute -right-6 -top-6 w-24 h-24 bg-brand-rose/10 rounded-full blur-2xl"></div>

                                <div className="w-12 h-12 bg-brand-rose/10 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-md">
                                    <Lock className="w-6 h-6 text-brand-rose" />
                                </div>
                                <h3 className="text-slate-900 font-serif font-black text-xl mb-2">Profile is Locked</h3>
                                <p className="text-slate-500 font-semibold text-sm mb-6 leading-relaxed">
                                    Unlock this profile to view contact numbers and complete address details. Keep your search moving forward!
                                </p>
                                <button
                                    onClick={handleUnlock}
                                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-brand-indigo hover:bg-brand-rose text-white rounded-xl text-xs uppercase tracking-wider font-bold transition-all shadow-md active:scale-[0.98]"
                                >
                                    <Shield className="w-4 h-4" /> Unlock Now
                                </button>
                            </div>
                        )}
                        */}
                    </div>

                    {/* Right Main Content (Details Sections) */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Personal & Religious Background */}
                        <Section title="Personal Background" icon={User} iconColor="text-brand-indigo">
                            <DetailRow icon={Calendar} label="Date of Birth" value={dobDisplay} iconColor="text-brand-indigo" />
                            <DetailRow icon={User} label="Gender" value={genderDisplay} iconColor="text-brand-indigo" />
                            <DetailRow icon={MapPin} label="Place of Birth" value={profile.birthPlace} iconColor="text-brand-indigo" />

                            <DetailRow icon={Ruler} label="Height" value={profile.height} iconColor="text-brand-indigo" />
                            <DetailRow icon={Users} label="Profile For" value={profile.profileFor} iconColor="text-brand-indigo" />
                            <DetailRow icon={Heart} label="Marital Status" value={profile.maritalStatus} iconColor="text-brand-rose" className="capitalize" />
                            <DetailRow icon={Users} label="Children" value={profile.children} iconColor="text-brand-rose" />
                            <DetailRow icon={MapPin} label="Current Location" value={profile.currentLocation} iconColor="text-slate-500" />
                            <DetailRow icon={MapPin} label="Country" value={profile.country} iconColor="text-slate-500" />
                            <DetailRow icon={User} label="Profile Managed By" value={profile.sendersInfo} iconColor="text-slate-500" />
                            {profile.expectations && (
                                <DetailRow icon={FileText} label="Partner Expectations" value={profile.expectations} iconColor="text-indigo-500" className="col-span-1 sm:col-span-2" />
                            )}
                        </Section>

                        {/* Community Details */}
                        <Section title="Community Details" icon={Star} iconColor="text-brand-yellow">
                            <DetailRow icon={Star} label="Religion" value={profile.religion} iconColor="text-brand-yellow" />
                            <DetailRow icon={Star} label="Caste" value={profile.caste} iconColor="text-brand-yellow" />
                            <DetailRow icon={Star} label="Sub-Caste" value={profile.subCaste} iconColor="text-brand-yellow" />
                            <DetailRow icon={Star} label="Ready for Intercaste" value={profile.readyForIntercaste ? 'Yes' : 'No'} iconColor="text-brand-yellow" />
                            <DetailRow icon={Star} label="Gana" value={profile.gana} iconColor="text-brand-yellow" />
                            <DetailRow icon={Star} label="Charana" value={profile.charana} iconColor="text-brand-yellow" />
                            <DetailRow icon={Clock} label="Time of Birth" value={profile.timeOfBirth} iconColor="text-brand-yellow" />
                        </Section>

                        {/* Education & Career */}
                        <Section title="Education & Career" icon={Briefcase} iconColor="text-brand-indigo">
                            <DetailRow icon={GraduationCap} label="Highest Education" value={profile.education} iconColor="text-brand-indigo" />
                            <DetailRow icon={Briefcase} label="Current Occupation" value={profile.occupation} iconColor="text-brand-indigo" />
                            <DetailRow icon={Briefcase} label="Annual Income" value={profile.annualIncome} iconColor="text-brand-teal" />
                            <DetailRow icon={MapPin} label="Work Location" value={profile.workingPlace} iconColor="text-brand-indigo" />
                        </Section>

                        {/* Family details - Always show structure */}
                        <Section title="Family Details" icon={Users} iconColor="text-brand-rose">
                            <DetailRow icon={User} label="Father's Name" value={profile.fatherName} iconColor="text-brand-rose" />
                            <DetailRow icon={Briefcase} label="Father's Occupation" value={profile.fatherOccupation} iconColor="text-brand-rose" />
                            <DetailRow icon={User} label="Mother's Name" value={profile.motherName} iconColor="text-brand-rose" />
                            <DetailRow icon={Briefcase} label="Mother's Occupation" value={profile.motherOccupation} iconColor="text-brand-rose" />
                            <DetailRow icon={Users} label="Brothers" value={profile.brother} iconColor="text-brand-rose" />
                            <DetailRow icon={Users} label="Sisters" value={profile.sister} iconColor="text-brand-rose" />
                            {profile.assets && (
                                <DetailRow icon={Briefcase} label="Assets / Properties" value={profile.assets} iconColor="text-brand-rose" className="col-span-1 sm:col-span-2" />
                            )}
                        </Section>

                        {/* Contact details */}
                        <Section title="Contact Information" icon={Phone} iconColor="text-brand-teal">
                            {isOwner || user?.role === 'admin' ? (
                                <>
                                    <DetailRow icon={Phone} label="Primary Contact" value={profile.contactNumber} iconColor="text-brand-teal" />
                                    <DetailRow icon={MapPin} label="Complete Address" value={profile.postalAddress} iconColor="text-brand-teal" />
                                </>
                            ) : (
                                <div className="col-span-1 sm:col-span-2 p-5 bg-emerald-50/50 border border-emerald-100/80 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-600 flex-shrink-0">
                                            <Phone className="w-5 h-5" />
                                        </div>
                                        <div className="text-left">
                                            <p className="text-sm font-semibold text-slate-800">
                                                To get contact information reach out to admin
                                            </p>
                                        </div>
                                    </div>
                                    <a
                                        href="https://wa.me/918123656445"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg active:scale-95 whitespace-nowrap"
                                    >
                                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.446L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.864.001-2.641-1.03-5.124-2.904-7c-1.873-1.875-4.361-2.907-7.008-2.908-5.44 0-9.866 4.414-9.869 9.865-.001 1.764.462 3.486 1.341 5.018l-.995 3.637 3.742-.981zm11.387-5.464c-.307-.154-1.817-.897-2.097-.999-.28-.102-.484-.154-.688.154-.204.307-.791.999-.969 1.199-.18.204-.359.227-.666.074-.307-.154-1.298-.478-2.472-1.526-.913-.814-1.53-1.819-1.709-2.126-.18-.307-.019-.473.134-.625.137-.137.307-.359.461-.54.154-.18.204-.307.307-.512.102-.204.051-.384-.026-.54-.077-.154-.688-1.66-.943-2.275-.248-.597-.501-.516-.688-.526-.178-.009-.383-.01-.588-.01-.205 0-.537.077-.817.384-.28.307-1.071 1.047-1.071 2.556 0 1.509 1.099 2.969 1.252 3.174.154.204 2.163 3.303 5.241 4.63.732.316 1.302.505 1.748.647.735.234 1.403.2 1.932.122.589-.088 1.817-.743 2.072-1.459.256-.716.256-1.33.18-1.459-.077-.128-.28-.204-.588-.359z"/>
                                        </svg>
                                        click here
                                    </a>
                                </div>
                            )}
                        </Section>

                    </div>
                </div>
            </div>

            {/* ─── Photo Viewer Modal ─── */}
            {isPhotoModalOpen && galleryPhoto && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <button
                        onClick={() => setIsPhotoModalOpen(false)}
                        className="absolute top-4 sm:top-6 right-4 sm:right-6 p-2 bg-white/10 hover:bg-white/25 rounded-full text-white transition-colors z-50"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div className="relative w-full max-w-5xl h-[80vh] flex items-center justify-center">
                        <img
                            src={galleryPhoto}
                            alt={`${profile.firstName}'s photo`}
                            className="max-w-full max-h-full object-contain rounded-lg"
                        />

                        {/* Prev / Next Controls for Modal */}
                        {photos && photos.length > 1 && (
                            <>
                                <button
                                    onClick={(e) => { e.stopPropagation(); setSelectedPhoto((prev) => (prev - 1 + photos.length) % photos.length); }}
                                    className="absolute left-0 sm:-left-12 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-all"
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); setSelectedPhoto((prev) => (prev + 1) % photos.length); }}
                                    className="absolute right-0 sm:-right-12 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-all"
                                >
                                    <ChevronRight className="w-6 h-6" />
                                </button>

                                {/* Image Counter */}
                                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-white/70 font-medium">
                                    {selectedPhoto + 1} / {photos.length}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfileDetail;
