import React, { useEffect } from 'react';
import { Calendar, MessageCircle, ChevronLeft } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import { getAssetUrl } from '../utils/assetUrl';
const BgImg = getAssetUrl('/assets/hero_wedding.jpg');

const STYLES = `
.bg-mandala-pattern {
    background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54.627 0l.83.83-1.66 1.66-.83-.83.83-.83zM0 54.627l.83.83-1.66 1.66-.83-.83.83-.83zm54.627-54.627l-1.66 1.66-.83-.83 1.66-1.66.83.83zm-54.627 54.627l-1.66 1.66-.83-.83 1.66-1.66.83.83zM15.255 0l.83.83-1.66 1.66-.83-.83.83-.83zm0 54.627l.83.83-1.66 1.66-.83-.83.83-.83zm-15.255-39.372l.83.83-1.66 1.66-.83-.83.83-.83zm54.627 0l.83.83-1.66 1.66-.83-.83.83-.83z' fill='%23ea580c' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
}
.premium-shadow {
    box-shadow: 0 10px 40px -10px rgba(234, 88, 12, 0.15);
}
`;

export default function HelpFAQ() {
    const navigate = useNavigate();
    useEffect(() => { window.scrollTo(0, 0); }, []);

    return (
        <div className="min-h-screen font-sans text-slate-900 selection:bg-brand-indigo selection:text-white relative">
            <style>{STYLES}</style>

            {/* Elegant backdrop watermark/photo and background color */}
            <div className="absolute inset-0 -z-10 bg-brand-cream pointer-events-none select-none overflow-hidden bg-mandala-pattern">
                <img src={BgImg} alt="" className="w-full h-full object-cover fixed opacity-[0.12]" />
            </div>

            {/* Header */}
            <div className="fixed top-0 left-0 right-0 z-[90] flex items-center px-4 sm:px-6 py-4 bg-brand-cream/95 backdrop-blur-md border-b border-slate-200/50 overflow-hidden shadow-sm">
                {/* Header background photo watermark */}
                <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.08] select-none">
                    <img src={BgImg} alt="" className="w-full h-full object-cover" />
                </div>
                <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-500 hover:text-brand-indigo font-bold text-sm transition-colors relative z-10">
                    <ChevronLeft className="w-5 h-5" /> Back to Home
                </button>
            </div>

            <div className="max-w-5xl mx-auto p-4 sm:p-8 py-24 mt-12">

                {/* Header */}
                <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-indigo mb-2 block">Support Center</span>
                    <h1 className="text-4xl sm:text-5xl font-black text-slate-900 font-serif mb-6">
                        Help & FAQs
                    </h1>
                    <p className="text-lg text-slate-600 font-medium leading-relaxed">
                        Here you'll find answers about creating your account, upgrading to
                        premium, unlocking profiles, and maintaining your privacy.
                    </p>
                </div>

                {/* Account and Registration */}
                <section className="mb-10">
                    <div className="bg-white rounded-3xl p-8 lg:p-10 border border-slate-200 premium-shadow border-l-8 border-l-brand-indigo text-left">
                        <h2 className="text-2xl font-black font-serif text-slate-900 mb-8 border-b border-slate-200 pb-4">
                            Account & Registration
                        </h2>
                        <div className="space-y-8">
                            <div>
                                <p className="text-slate-900 font-bold mb-2 text-lg">
                                    1. How do I create an account?
                                </p>
                                <p className="text-slate-600 font-medium leading-relaxed">
                                    Click the "Register" button on the homepage and fill in your
                                    basic details. After registering, verify your email or mobile
                                    number to activate your account.
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-900 font-bold mb-2 text-lg">
                                    2. Is registration free?
                                </p>
                                <p className="text-slate-600 font-medium leading-relaxed">
                                    Yes, registration and browsing limited profiles are free. To
                                    view full profile details, you need a Premium Membership.
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-900 font-bold mb-2 text-lg">
                                    3. I forgot my password. What should I do?
                                </p>
                                <p className="text-slate-600 font-medium leading-relaxed">
                                    Click on "Forgot Password" on the login page and follow the
                                    instructions to reset it.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Premium Membership & Payments */}
                <section className="mb-10">
                    <div className="bg-white rounded-3xl p-8 lg:p-10 border border-slate-200 premium-shadow border-l-8 border-l-brand-rose text-left">
                        <h2 className="text-2xl font-black font-serif text-slate-900 mb-8 border-b border-slate-200 pb-4">
                            Premium Membership & Payments
                        </h2>
                        <div className="space-y-8">
                            <div>
                                <p className="text-slate-900 font-bold mb-2 text-lg">
                                    4. How do I become a Premium Member?
                                </p>
                                <p className="text-slate-600 font-medium leading-relaxed">
                                    If you like someone's profile, you can unlock their full details
                                    by becoming a Premium Member.
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-900 font-bold mb-2 text-lg">
                                    5. How do I make the payment?
                                </p>
                                <p className="text-slate-600 font-medium leading-relaxed">
                                    We currently do not use an online payment gateway. You can pay
                                    using the Matrimony Team's official QR code or bank account
                                    details shown on the Premium page.
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-900 font-bold mb-2 text-lg">
                                    6. What should I do after making the payment?
                                </p>
                                <p className="text-slate-600 font-medium leading-relaxed">
                                    After payment, note your Transaction ID and submit it in the
                                    payment confirmation form on the website. Alternatively, you can
                                    share your payment proof and profile ID directly with the
                                    Matrimony Team on WhatsApp.
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-900 font-bold mb-2 text-lg">
                                    7. How long does it take to verify my payment?
                                </p>
                                <p className="text-slate-600 font-medium leading-relaxed">
                                    Once you share your payment details, our Matrimony Team verifies
                                    them manually within 1–2 working hours or within 24 hours at
                                    most.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Communication & Privacy */}
                <section className="mb-10">
                    <div className="bg-white rounded-3xl p-8 lg:p-10 border border-slate-200 premium-shadow border-l-8 border-l-brand-indigo text-left">
                        <h2 className="text-2xl font-black font-serif text-slate-900 mb-8 border-b border-slate-200 pb-4">
                            Communication & Privacy
                        </h2>
                        <div className="space-y-8">
                            <div>
                                <p className="text-slate-900 font-bold mb-2 text-lg">
                                    8. Can I contact a profile directly?
                                </p>
                                <p className="text-slate-600 font-medium leading-relaxed">
                                    Yes. Once you unlock a profile as a Premium Member, you'll
                                    be able to view the person's full profile details, including
                                    contact information.
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-900 font-bold mb-2 text-lg">
                                    9. How is my data protected?
                                </p>
                                <p className="text-slate-600 font-medium leading-relaxed">
                                    Your personal information is secure. Contact details are only
                                    visible to verified premium users. We never share your data with
                                    third parties.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact Support */}
                <section className="mt-12">
                    <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 text-center relative overflow-hidden premium-shadow border-t-4 border-t-brand-indigo">
                        <div className="absolute inset-0 opacity-10 bg-mandala-pattern invert"></div>
                        <div className="relative z-10">
                            <h2 className="text-3xl font-black font-serif text-white mb-4">
                                Still need help?
                            </h2>
                            <p className="text-gray-300 mb-8 max-w-2xl mx-auto font-medium">
                                Reach out to our support team and we will be happy to assist you in your journey.
                            </p>

                            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                                {/* Availability */}
                                <div className="flex items-center gap-4 bg-white/10 px-6 py-4 rounded-xl backdrop-blur-sm border border-white/20">
                                    <Calendar className="w-6 h-6 text-brand-teal" />
                                    <p className="text-sm font-bold tracking-wide">Mon–Sat, 10 AM – 6 PM (IST)</p>
                                </div>

                                {/* WhatsApp */}
                                <div className="flex items-center gap-4 bg-white/10 px-6 py-4 rounded-lg backdrop-blur-sm border border-white/20">
                                    <MessageCircle className="w-6 h-6 text-[#25D366]" />
                                    <p className="text-sm font-semibold tracking-wide">+91-81236 56445</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
