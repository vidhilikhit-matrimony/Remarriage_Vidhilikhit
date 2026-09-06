import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { forgotPassword, resetPassword } from '../services/authService';
import { getAssetUrl } from '../utils/assetUrl';
const LogoImg = getAssetUrl('/assets/vidhilikhit_logo.webp');
const BgImg = getAssetUrl('/assets/hero_wedding.jpg');

const ForgotPassword = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1); // 1: Request OTP, 2: Reset Password
    const [email, setEmail] = useState('');
    const [formData, setFormData] = useState({
        otp: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleRequestOTP = async (e) => {
        e.preventDefault();
        if (!email) {
            toast.error('Please enter your email');
            return;
        }

        setIsLoading(true);
        try {
            const response = await forgotPassword(email);
            if (response.success) {
                toast.success(response.message || 'OTP sent to your email.');
                setStep(2);
            } else {
                toast.error(response.message || 'Failed to send OTP.');
            }
        } catch (error) {
            toast.error(error.message || 'An error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();

        if (formData.newPassword !== formData.confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        if (formData.newPassword.length < 8) {
            toast.error('Password must be at least 8 characters');
            return;
        }

        if (!formData.otp || formData.otp.length !== 6) {
            toast.error('Please enter a valid 6-digit OTP');
            return;
        }

        setIsLoading(true);
        try {
            const response = await resetPassword({
                email,
                otp: formData.otp,
                newPassword: formData.newPassword,
                confirmPassword: formData.confirmPassword
            });

            if (response.success) {
                toast.success('Password reset successful. Please login.');
                navigate('/login');
            } else {
                toast.error(response.message || 'Failed to reset password.');
            }
        } catch (error) {
            toast.error(error.message || 'An error occurred during password reset.');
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

                <div className="text-center mb-8">
                    <h1 className="text-2xl font-serif font-bold text-slate-900 mb-2">
                        {step === 1 ? 'Forgot Password' : 'Reset Password'}
                    </h1>
                    <p className="text-sm font-medium text-slate-500">
                        {step === 1 ? 'Enter your email to receive an OTP' : 'Enter the OTP and your new password'}
                    </p>
                </div>

                {step === 1 ? (
                    <form onSubmit={handleRequestOTP} className="space-y-6">
                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block mt-2">
                                <Mail className="w-4 h-4 inline mr-2 text-slate-400" />
                                Email
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 text-sm font-semibold border border-slate-200 bg-slate-50 rounded-xl focus:border-brand-rose focus:bg-white focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all text-slate-800"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-brand-indigo hover:bg-brand-rose text-white font-bold py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md mt-4"
                        >
                            {isLoading ? 'Sending Request...' : 'Send OTP'}
                        </button>

                        <div className="text-center mt-6">
                            <Link to="/login" className="text-xs font-bold text-slate-500 hover:text-brand-rose transition-colors">
                                ← Back to Login
                            </Link>
                        </div>
                    </form>
                ) : (
                    <form onSubmit={handleResetPassword} className="space-y-6">
                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block mt-2">Enter OTP</label>
                            <input
                                type="text"
                                name="otp"
                                value={formData.otp}
                                onChange={handleChange}
                                className="w-full px-4 py-3 text-center text-2xl tracking-widest font-bold border border-slate-200 bg-slate-50 rounded-xl focus:border-brand-rose focus:bg-white focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all text-slate-800"
                                placeholder="000000"
                                maxLength={6}
                                required
                            />
                        </div>

                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block mt-2">
                                <Lock className="w-4 h-4 inline mr-2 text-slate-400" />
                                New Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="newPassword"
                                    value={formData.newPassword}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 text-sm font-semibold border border-slate-200 bg-slate-50 rounded-xl focus:border-brand-rose focus:bg-white focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all pr-12 text-slate-800"
                                    placeholder="Enter new password"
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
                        </div>

                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block mt-2">
                                <Lock className="w-4 h-4 inline mr-2 text-slate-400" />
                                Confirm New Password
                            </label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="w-full px-4 py-3 text-sm font-semibold border border-slate-200 bg-slate-50 rounded-xl focus:border-brand-rose focus:bg-white focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all text-slate-800"
                                placeholder="Confirm new password"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-brand-indigo hover:bg-brand-rose text-white font-bold py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md mt-4"
                        >
                            {isLoading ? 'Resetting Password...' : 'Reset Password'}
                        </button>

                        <div className="text-center mt-6">
                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="text-xs font-bold text-slate-500 hover:text-brand-rose transition-colors"
                            >
                                ← Back to request OTP
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default ForgotPassword;
