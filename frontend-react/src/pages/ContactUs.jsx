import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, Mail, Phone, Clock } from 'lucide-react';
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

export default function ContactUs() {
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

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 mt-12">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-indigo mb-2 block">Get in Touch</span>
                    <h1 className="text-4xl sm:text-5xl font-black text-slate-900 font-serif mb-6">Contact Us</h1>
                    <p className="text-lg text-slate-600 font-medium leading-relaxed">
                        Have a question or need assistance? We are here to help you find your perfect life partner.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Contact Details Panel */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-white rounded-3xl border border-slate-200 premium-shadow p-8 border-t-4 border-t-brand-rose">
                            <h3 className="font-black text-slate-900 font-serif text-2xl mb-8">Head Office</h3>

                            <ul className="space-y-6 text-slate-600 font-medium">
                                <li className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center border border-slate-200 flex-shrink-0">
                                        <MapPin className="w-5 h-5 text-brand-indigo" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 mb-1">Address</p>
                                        <p className="text-sm leading-relaxed">NGO'S Colony, Kalaburagi,<br />Karnataka</p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center border border-slate-200 flex-shrink-0">
                                        <Phone className="w-5 h-5 text-brand-indigo" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 mb-1">Phone</p>
                                        <p className="text-sm leading-relaxed">+91 8123656445</p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center border border-slate-200 flex-shrink-0">
                                        <Mail className="w-5 h-5 text-brand-indigo" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 mb-1">Email</p>
                                        <p className="text-sm leading-relaxed">support@vidhilikhit.com</p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center border border-slate-200 flex-shrink-0">
                                        <Clock className="w-5 h-5 text-brand-indigo" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 mb-1">Working Hours</p>
                                        <p className="text-sm leading-relaxed">Mon - Sat: 10:00 AM - 6:00 PM</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="lg:col-span-8 bg-white rounded-3xl overflow-hidden border border-slate-200 premium-shadow border-t-4 border-t-brand-indigo">
                        <div className="flex flex-col h-full w-full">
                            {/* Map Section */}
                            <div className="w-full bg-brand-cream min-h-[400px]">
                                <iframe
                                    src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=NGO'S%20Colony,%20Kalaburagi,%20Karnataka+(VidhiLikhit)&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, minHeight: '400px' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="VidhiLikhit Office Location"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
