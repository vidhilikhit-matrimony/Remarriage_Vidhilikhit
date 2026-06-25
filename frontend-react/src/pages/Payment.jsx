import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useSelector } from 'react-redux';
import { QrCode, Upload, Check, Loader2, ArrowLeft, Shield, AlertCircle } from 'lucide-react';
import api from '../services/api';
import { getAssetUrl } from '../utils/assetUrl';
const qrCodeImg = getAssetUrl('/assets/payment-qr.webp');
const BgImg = getAssetUrl('/assets/hero_wedding.jpg');


const Payment = () => {
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    // Dynamic Plans State
    const [plans, setPlans] = useState([]);
    const [loadingPlans, setLoadingPlans] = useState(true);
    const [selectedPlan, setSelectedPlan] = useState('');
    const [hasPendingPayment, setHasPendingPayment] = useState(false);
    const [termsAccepted, setTermsAccepted] = useState(false);

    const [transactionId, setTransactionId] = useState('');
    const [screenshot, setScreenshot] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [step, setStep] = useState(1); // 1: Select Plan, 2: Payment & Upload

    // Fetch active plans on mount
    React.useEffect(() => {
        const fetchPlans = async () => {
            try {
                const response = await api.get('/plans/active');
                const activePlans = response.data || [];
                setPlans(activePlans);

                if (activePlans.length > 0) {
                    const popularPlan = activePlans.find(p => p.popular) || activePlans[0];
                    setSelectedPlan(popularPlan._id);
                }
            } catch (error) {
                console.error('Failed to fetch plans:', error);
                toast.error('Failed to load subscription plans');
            } finally {
                setLoadingPlans(false);
            }
        };

        const checkPendingPayment = async () => {
            try {
                const response = await api.get('/subscriptions/my-status');
                if (response.success && response.hasPending) {
                    setHasPendingPayment(true);
                }
            } catch (error) {
                console.error('Failed to check pending payment status:', error);
            }
        };

        fetchPlans();
        if (user?.hasProfile) {
             checkPendingPayment();
        }
    }, [user]);

    const handleScreenshotChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                toast.error('File size must be less than 5MB');
                return;
            }
            setScreenshot(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!transactionId || !screenshot) {
            toast.error('Please provide transaction ID and screenshot');
            return;
        }

        setIsSubmitting(true);

        try {
            const formData = new FormData();
            formData.append('planId', selectedPlan);
            formData.append('transactionId', transactionId);
            formData.append('screenshot', screenshot);

            const response = await api.post('/subscriptions/payment', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (response.success) {
                toast.success('Payment submitted successfully! Admin will verify shortly.');
                navigate('/profiles');
            } else {
                toast.error(response.message || 'Submission failed');
            }
        } catch (error) {
            console.error('Payment error:', error);
            toast.error(error.response?.data?.message || 'Failed to submit payment');
        } finally {
            setIsSubmitting(false);
        }
    };

    const currentPlan = plans.find(p => p._id === selectedPlan) || {};

    if (loadingPlans) {
        return (
            <div className="min-h-screen flex items-center justify-center relative">
                {/* Elegant backdrop watermark/photo and background color */}
                <div className="absolute inset-0 -z-10 bg-brand-cream pointer-events-none select-none overflow-hidden">
                    <img src={BgImg} alt="" className="w-full h-full object-cover fixed opacity-[0.12]" />
                </div>
                <Loader2 className="w-10 h-10 animate-spin text-brand-indigo" />
            </div>
        );
    }

    if (plans.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center text-center px-4 relative">
                {/* Elegant backdrop watermark/photo and background color */}
                <div className="absolute inset-0 -z-10 bg-brand-cream pointer-events-none select-none overflow-hidden">
                    <img src={BgImg} alt="" className="w-full h-full object-cover fixed opacity-[0.12]" />
                </div>
                <div>
                    <h2 className="text-2xl font-serif font-black text-slate-800">No Plans Available</h2>
                    <p className="text-slate-500 mt-2 font-medium">Subscription plans are currently being updated. Please try again later.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8 px-4 relative">
            {/* Elegant backdrop watermark/photo and background color */}
            <div className="absolute inset-0 -z-10 bg-brand-cream pointer-events-none select-none overflow-hidden">
                <img src={BgImg} alt="" className="w-full h-full object-cover fixed opacity-[0.12]" />
            </div>
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => step === 1 ? navigate(-1) : setStep(1)}
                            className="p-2 rounded-full hover:bg-brand-rose/10 transition-colors"
                        >
                            <ArrowLeft className="w-6 h-6 text-slate-600 hover:text-brand-rose transition-colors" />
                        </button>
                        <div>
                            <h1 className="text-3xl font-serif font-black text-slate-900 tracking-tight">
                                Unlock Profiles
                            </h1>
                            <p className="text-slate-500 font-bold mt-1">Choose a plan to view full profile details</p>
                        </div>
                    </div>
                    <div>

                    </div>
                </div>

                {!user?.hasProfile && (
                    <div className="mb-6 bg-brand-rose/10 border border-brand-rose/20 rounded-2xl p-4 flex gap-3 text-brand-rose">
                        <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <div>
                            <h3 className="font-bold">Profile Required</h3>
                            <p className="text-sm mt-1">Please create your profile before buying or renewing a subscription.</p>
                            <p className="text-sm mt-1 font-semibold">Note: Until a profile is created, you cannot proceed to buy or renew a subscription.</p>
                            <button
                                onClick={() => navigate('/create-profile')}
                                className="mt-4 px-4 py-2 bg-brand-rose hover:bg-rose-600 text-white text-sm font-bold uppercase tracking-wider rounded-xl transition-colors shadow-sm"
                            >
                                Create Profile Now
                            </button>
                        </div>
                    </div>
                )}

                {hasPendingPayment && (
                    <div className="mb-6 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3 text-amber-800">
                        <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <div>
                            <h3 className="font-bold">Payment Under Verification</h3>
                            <p className="text-sm mt-1">You already have a payment request pending verification. Please wait for the admin to approve or reject your current request before submitting another.</p>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column: Plan Selection */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-serif font-black text-slate-800 mb-4">
                            Select a Plan
                        </h2>
                        {plans.map((plan) => (
                            <div
                                key={plan._id}
                                onClick={() => setSelectedPlan(plan._id)}
                                className={`
                                    relative cursor-pointer rounded-2xl p-6 border-2 transition-all duration-300
                                    ${selectedPlan === plan._id
                                        ? 'border-brand-indigo bg-brand-indigo/5 shadow-md'
                                        : 'border-slate-200 hover:border-brand-indigo/30 bg-white'}
                                `}
                            >
                                {plan.popular && (
                                    <span className="absolute -top-3 right-4 bg-gradient-to-r from-brand-rose to-pink-500 text-white text-xs font-black uppercase tracking-widest px-4 py-1 rounded-full shadow-lg">
                                        MOST POPULAR
                                    </span>
                                )}

                                <div className="flex justify-between items-center">
                                    <div>
                                        <h3 className="font-bold text-lg text-slate-900">{plan.name}</h3>
                                        <p className="text-slate-500 text-sm mt-1">Unlock <strong className="text-brand-indigo">{plan.views} Profiles</strong></p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-bold text-slate-900">₹{plan.amount}</div>
                                        {selectedPlan === plan._id && (
                                            <div className="flex justify-end mt-2">
                                                <div className="bg-brand-teal text-white rounded-full p-1 shadow-md shadow-brand-teal/20">
                                                    <Check className="w-4 h-4" />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}

                        <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex gap-3 mt-6">
                            <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-blue-800">
                                <strong>Secure Payment:</strong> Verification usually takes less than 30 minutes during business hours.
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Payment & Upload */}
                    <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 lg:p-8">
                        {step === 1 ? (
                            <div className="text-center py-10">
                                <QrCode className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                                <h3 className="text-xl font-serif font-black text-slate-900 mb-2">Ready to Pay?</h3>
                                <p className="text-slate-500 font-medium mb-6 max-w-xs mx-auto">
                                    Selected: <strong>{currentPlan.name}</strong> (₹{currentPlan.amount})
                                </p>

                                <div className="mb-6 text-left max-w-md mx-auto">
                                    <label className="flex items-start gap-3 cursor-pointer p-4 bg-slate-50 rounded-2xl border border-slate-200 hover:border-brand-indigo transition-colors group">
                                        <div className="flex-shrink-0 mt-0.5">
                                            <input
                                                type="checkbox"
                                                checked={termsAccepted}
                                                onChange={(e) => setTermsAccepted(e.target.checked)}
                                                disabled={!user?.hasProfile || hasPendingPayment}
                                                className="w-5 h-5 rounded border-slate-300 text-brand-indigo focus:ring-brand-indigo"
                                            />
                                        </div>
                                        <div className="text-xs font-bold text-slate-600 leading-relaxed group-hover:text-slate-900 transition-colors">
                                            "I confirm that I have read and agree to the <a href="/terms-of-service" target="_blank" className="text-brand-indigo hover:underline">Terms & Conditions</a> and <a href="/privacy-policy" target="_blank" className="text-brand-indigo hover:underline">Privacy Policy</a>. I understand that the platform is a matchmaking service only and does not guarantee marriage. I agree that all payments made are non-refundable, and I am responsible for verifying the authenticity of profiles and interactions."
                                        </div>
                                    </label>
                                </div>

                                <button
                                    onClick={() => setStep(2)}
                                    disabled={!user?.hasProfile || hasPendingPayment || !termsAccepted}
                                    className={`btn w-full py-3 text-lg ${
                                        !user?.hasProfile || hasPendingPayment || !termsAccepted
                                            ? 'bg-slate-200 text-slate-500 cursor-not-allowed' 
                                            : 'btn-primary'
                                    }`}
                                >
                                    {hasPendingPayment ? 'Payment Pending' : 'Proceed to Payment'}
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="text-center mb-6">
                                    <p className="text-sm text-brand-indigo uppercase tracking-widest font-black mb-4">Scan QR & Pay</p>

                                    <div className="bg-white p-2 rounded-2xl border-2 border-dashed border-slate-200 inline-block mb-4 shadow-sm">
                                        <img src={qrCodeImg} alt="UPI QR Code" className="w-56 h-auto rounded-xl" />
                                    </div>

                                    <p className="text-xl font-serif font-black text-slate-900">
                                        Pay ₹{currentPlan.amount}
                                    </p>
                                    <p className="text-xs font-bold text-slate-500 mt-1 font-mono tracking-wider">UPI ID: 40111000380kagb@cnrb</p>
                                </div>

                                <div className="space-y-4 pt-6 border-t border-slate-100">
                                    <div>
                                        <label className="label text-xs font-bold uppercase tracking-wider text-slate-700">Transaction ID / UTR</label>
                                        <input
                                            type="text"
                                            value={transactionId}
                                            onChange={(e) => setTransactionId(e.target.value)}
                                            placeholder="e.g. 123456789012"
                                            className="input"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="label text-xs font-bold uppercase tracking-wider text-slate-700">Upload Screenshot</label>
                                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-2xl hover:border-brand-indigo transition-colors cursor-pointer relative overflow-hidden group">
                                            {previewUrl ? (
                                                <div className="relative w-full h-48">
                                                    <img src={previewUrl} alt="Preview" className="w-full h-full object-contain" />
                                                    <button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            setScreenshot(null);
                                                            setPreviewUrl(null);
                                                        }}
                                                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 shadow-lg hover:bg-red-600"
                                                    >
                                                        <ArrowLeft className="w-4 h-4 rotate-45" />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="space-y-1 text-center">
                                                    <Upload className="mx-auto h-12 w-12 text-slate-400 group-hover:text-brand-indigo transition-colors" />
                                                    <div className="flex text-sm text-slate-600 font-bold">
                                                        <label className="relative cursor-pointer rounded-md text-brand-indigo hover:text-brand-indigo/80 focus-within:outline-none">
                                                            <span>Upload a file</span>
                                                            <input
                                                                type="file"
                                                                className="sr-only"
                                                                accept="image/*"
                                                                onChange={handleScreenshotChange}
                                                                required
                                                            />
                                                        </label>
                                                        <p className="pl-1">or drag and drop</p>
                                                    </div>
                                                    <p className="text-xs text-slate-500">PNG, JPG up to 5MB</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting || hasPendingPayment}
                                    className="btn btn-primary w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <><Loader2 className="w-5 h-5 animate-spin mr-2" /> Submitting...</>
                                    ) : hasPendingPayment ? (
                                        'Payment Pending Verification'
                                    ) : (
                                        'Submit for Verification'
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payment;
