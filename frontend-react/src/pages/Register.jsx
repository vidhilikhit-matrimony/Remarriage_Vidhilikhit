import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { Mail, Lock, User, Eye, EyeOff, ArrowLeft, Phone } from 'lucide-react';
import { register as registerService, verifyOTP as verifyOTPService } from '../services/authService';
import { loginSuccess } from '../redux/slices/authSlice';
import { getAssetUrl } from '../utils/assetUrl';
const LogoImg = getAssetUrl('/assets/vidhilikhit_logo.webp');
const BgImg = getAssetUrl('/assets/hero_wedding.jpg');

const Register = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [step, setStep] = useState(1); // 1: Register, 2: OTP Verification
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        phoneNumber: ''
    });
    const [otp, setOtp] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        const phoneRegex = /^[6-9]\d{9}$/;
        if (!phoneRegex.test(formData.phoneNumber)) {
            toast.error('Please enter a valid 10-digit Indian mobile number');
            return;
        }

        if (formData.password.length < 8) {
            toast.error('Password must be at least 8 characters');
            return;
        }

        setIsLoading(true);

        try {
            const response = await registerService(formData);

            if (response.success) {
                toast.success('Registration successful! Please verify your email.');
                setStep(2);
            } else {
                toast.error(response.message || 'Registration failed');
            }
        } catch (error) {
            toast.error(error.message || 'An error occurred during registration');
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();

        if (!otp || otp.length !== 6) {
            toast.error('Please enter a valid 6-digit OTP');
            return;
        }

        setIsLoading(true);

        try {
            const response = await verifyOTPService({ ...formData, otp });

            if (response.success) {
                // Auto-login: store tokens and user data via Redux
                dispatch(loginSuccess(response.data));

                toast.success('Email verified! You are now logged in.');
                navigate('/profiles');
            } else {
                toast.error(response.message || 'OTP verification failed');
            }
        } catch (error) {
            toast.error(error.message || 'An error occurred during verification');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col lg:flex-row items-center justify-center p-6 lg:p-12 lg:gap-24 relative overflow-hidden">

            {/* Elegant Black/Dark Background */}
            <div className="absolute inset-0 z-0 bg-slate-950">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 opacity-95"></div>
            </div>

            {/* Left Branding / Logo Outside the Box */}
            <div className="mb-8 lg:mb-0 text-center animate-fade-in flex flex-col items-center justify-center z-10">
                <div className="bg-white p-2.5 rounded-2xl shadow-sm border border-brand-rose/20 mb-4">
                    <img src={LogoImg} alt="Vidhilikhit For All Caste Logo" className="w-20 sm:w-24 h-auto object-contain hover:scale-105 transition-transform duration-500 bg-white rounded-xl p-1" />
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-black text-white mt-2 tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] whitespace-nowrap">Vidhilikhit For All Caste</h2>
                <p className="text-slate-200 font-semibold text-sm sm:text-base mt-2.5 text-center drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">Find your perfect match.</p>
            </div>

            <div className="w-full max-w-md animate-fade-in shadow-2xl p-8 border border-white/10 rounded-3xl bg-white/95 backdrop-blur-md z-10 transition-all duration-300">
                {/* Back Link */}
                <Link to="/" className="inline-flex items-center text-sm text-slate-500 hover:text-brand-rose mb-6 transition-colors font-bold">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                </Link>

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-serif font-bold text-slate-900 mb-2">
                        {step === 1 ? 'Create Account' : 'Verify Email'}
                    </h1>
                    <p className="text-sm font-medium text-slate-500">
                        {step === 1 ? 'Join VidhiLikhit Matrimonial' : 'Enter OTP'}
                    </p>
                </div>

                {step === 1 ? (
                    /* Registration Form */
                    <form onSubmit={handleRegister} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block mt-2">
                                    First Name
                                </label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 text-sm font-semibold border border-slate-200 bg-slate-50 rounded-xl focus:border-brand-rose focus:bg-white focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all text-slate-800"
                                    placeholder="First"
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block mt-2">
                                    Last Name
                                </label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 text-sm font-semibold border border-slate-200 bg-slate-50 rounded-xl focus:border-brand-rose focus:bg-white focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all text-slate-800"
                                    placeholder="Last"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block mt-2">
                                <Mail className="w-4 h-4 inline mr-2 text-slate-400" />
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-4 py-3 text-sm font-semibold border border-slate-200 bg-slate-50 rounded-xl focus:border-brand-rose focus:bg-white focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all text-slate-800"
                                placeholder="Email"
                                required
                            />
                        </div>

                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block mt-2">
                                <Lock className="w-4 h-4 inline mr-2 text-slate-400" />
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 text-sm font-semibold border border-slate-200 bg-slate-50 rounded-xl focus:border-brand-rose focus:bg-white focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all pr-12 text-slate-800"
                                    placeholder="Password"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-brand-rose"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                            <p className="text-xs mt-1.5 font-bold text-slate-400">Minimum 8 characters</p>
                        </div>

                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block mt-2">
                                <Phone className="w-4 h-4 inline mr-2 text-slate-400" />
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                                className="w-full px-4 py-3 text-sm font-semibold border border-slate-200 bg-slate-50 rounded-xl focus:border-brand-rose focus:bg-white focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all text-slate-800"
                                placeholder="10-digit mobile number"
                                maxLength={10}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-brand-indigo hover:bg-brand-rose text-white font-bold py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md mt-4"
                        >
                            {isLoading ? 'Wait...' : 'Create Account'}
                        </button>
                    </form>
                ) : (
                    /* OTP Verification Form */
                    <form onSubmit={handleVerifyOTP} className="space-y-6">
                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block mt-2">Enter OTP</label>
                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                className="w-full px-4 py-3 text-center text-2xl tracking-widest font-bold border border-slate-200 bg-slate-50 rounded-xl focus:border-brand-rose focus:bg-white focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all text-slate-800"
                                placeholder="000000"
                                maxLength={6}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-brand-indigo hover:bg-brand-rose text-white font-bold py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md mt-4"
                        >
                            {isLoading ? 'Verifying...' : 'Verify OTP'}
                        </button>

                        <div className="text-center mt-6">
                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="text-xs font-bold text-slate-500 hover:text-brand-rose transition-colors"
                            >
                                ← Back to registration
                            </button>
                        </div>
                    </form>
                )}

                {/* Login Link */}
                <div className="mt-8 text-center pt-6 border-t border-slate-100">
                    <p className="text-sm font-semibold text-slate-600">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="text-brand-indigo hover:text-brand-rose font-bold ml-1 transition-colors"
                        >
                            Login here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
