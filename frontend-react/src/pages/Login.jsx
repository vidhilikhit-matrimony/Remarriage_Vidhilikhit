import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { login as loginService } from '../services/authService';
import { loginStart, loginSuccess, loginFailure } from '../redux/slices/authSlice';
import { getAssetUrl } from '../utils/assetUrl';
const LogoImg = getAssetUrl('/assets/vidhilikhit_logo.webp');
const BgImg = getAssetUrl('/assets/hero_wedding.jpg');

const Login = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            toast.error('Please fill in all fields');
            return;
        }

        setIsLoading(true);
        dispatch(loginStart());

        try {
            const response = await loginService(formData);

            if (response.success) {
                dispatch(loginSuccess(response.data));
                toast.success('Login successful!');
                const { user } = response.data;
                if (user.isAdmin) {
                    navigate('/admin/dashboard');
                } else {
                    navigate('/profiles');
                }
            } else {
                dispatch(loginFailure(response.message));
                toast.error(response.message || 'Login failed');
            }
        } catch (error) {
            const errorMessage = error.message || 'An error occurred during login';
            dispatch(loginFailure(errorMessage));
            toast.error(errorMessage);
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
                        Welcome Back
                    </h1>
                    <p className="text-sm font-medium text-slate-500">
                        Sign in to your account
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Email */}
                    <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">
                            <Mail className="w-4 h-4 inline mr-2 text-slate-400" />
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 text-sm font-semibold border border-slate-200 bg-slate-50 rounded-xl focus:border-brand-rose focus:bg-white focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all text-slate-800"
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    {/* Password */}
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
                                placeholder="Enter your password"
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

                    {/* Forgot Password */}
                    <div className="text-right mt-1">
                        <Link
                            to="/forgot-password"
                            className="text-xs font-bold text-slate-500 hover:text-brand-rose transition-colors"
                        >
                            Forgot password?
                        </Link>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-brand-indigo hover:bg-brand-rose text-white font-bold py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md mt-4"
                    >
                        {isLoading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                {/* Register Link */}
                <div className="mt-8 text-center pt-6 border-t border-slate-100">
                    <p className="text-sm font-semibold text-slate-600">
                        Don't have an account?{' '}
                        <Link
                            to="/register"
                            className="text-brand-indigo hover:text-brand-rose font-bold ml-1 transition-colors"
                        >
                            Register here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
