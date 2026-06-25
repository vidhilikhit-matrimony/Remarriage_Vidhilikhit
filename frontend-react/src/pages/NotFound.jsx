import React from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon, ArrowLeft } from 'lucide-react';
import { getAssetUrl } from '../utils/assetUrl';
const BgImg = getAssetUrl('/assets/hero_wedding.jpg');

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center font-sans p-4 relative">
            {/* Elegant backdrop watermark/photo and background color */}
            <div className="absolute inset-0 -z-10 bg-brand-cream pointer-events-none select-none overflow-hidden">
                <img src={BgImg} alt="" className="w-full h-full object-cover fixed opacity-[0.12]" />
            </div>
            <div className="text-center bg-white p-12 rounded-[2rem] shadow-xl border border-slate-200 relative z-10">
                <h1 className="text-9xl font-black text-brand-indigo font-serif mb-4">404</h1>
                <h2 className="text-3xl font-black text-slate-900 font-serif mb-4">Page Not Found</h2>
                <p className="text-slate-600 font-medium mb-8 max-w-md mx-auto">
                    The page you're looking for doesn't exist or has been moved.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/" className="flex items-center justify-center bg-brand-indigo hover:bg-brand-indigo/90 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md shadow-brand-indigo/20">
                        <HomeIcon className="w-5 h-5 mr-2" />
                        Go Home
                    </Link>
                    <button onClick={() => window.history.back()} className="flex items-center justify-center bg-white border-2 border-slate-200 text-slate-700 hover:border-brand-indigo hover:text-brand-indigo hover:bg-brand-indigo/5 px-6 py-3 rounded-xl font-bold transition-all shadow-sm">
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Go Back
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
