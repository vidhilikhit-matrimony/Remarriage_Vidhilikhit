import React, { useState } from 'react';
import { toast } from 'sonner';
import { FileDown, Loader2, Download, FileText, Shield } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const AdminReports = () => {
    const [community, setCommunity] = useState('all');
    const [gender, setGender] = useState('all');
    const [isDownloading, setIsDownloading] = useState(false);
    const [error, setError] = useState('');

    const handleDownload = async () => {
        setError('');
        setIsDownloading(true);
        try {
            const query = new URLSearchParams({ community, gender }).toString();
            const token = localStorage.getItem('accessToken');
            const response = await fetch(`${API_BASE}/reports/profiles/admin?${query}`, {
                method: 'GET',
                headers: { Authorization: `Bearer ${token}` }
            });

            if (!response.ok) {
                let msg = 'Download failed. Please try again.';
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
            const cd = response.headers.get('content-disposition');
            const match = cd?.match(/filename="?([^"]+)"?/i);
            link.href = url;
            link.download = match ? match[1] : 'VidhiLikhit_Admin_Profiles.pdf';
            link.target = '_blank';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            toast.success('PDF downloaded successfully!');
        } catch (err) {
            setError('Network error. Please check your connection.');
        } finally {
            setIsDownloading(false);
        }
    };

    const filterLabel = [
        community !== 'all' ? community.charAt(0).toUpperCase() + community.slice(1) : 'All Communities',
        gender !== 'all' ? gender.charAt(0).toUpperCase() + gender.slice(1) : 'All Genders',
    ].join(' · ');

    return (
        <div className="space-y-6">
            {/* Header Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center gap-3 mb-1">
                    <div className="p-3 bg-brand-indigo/10 rounded-xl">
                        <FileDown className="w-6 h-6 text-brand-indigo" />
                    </div>
                    <div>
                        <h2 className="text-xl font-black font-serif text-slate-900">Download Profiles PDF</h2>
                        <p className="text-sm text-slate-500 font-medium mt-1">
                            Admin report — includes phone number &amp; postal address
                        </p>
                    </div>
                    <span className="ml-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/20">
                        <Shield className="w-3 h-3" /> Admin Only
                    </span>
                </div>
            </div>

            {/* Filters + Download */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="font-bold text-slate-700 mb-4 text-sm uppercase tracking-wider">
                    Select Filters
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                    {/* Community */}
                    <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">
                            Community
                        </label>
                        <select
                            value={community}
                            onChange={e => { setCommunity(e.target.value); setError(''); }}
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 outline-none focus:ring-2 focus:ring-brand-indigo transition-all font-medium"
                        >
                            <option value="all">All Communities</option>
                            <option value="brahmin">Brahmin</option>
                            <option value="lingayat">Lingayat</option>
                        </select>
                    </div>

                    {/* Gender */}
                    <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">
                            Gender
                        </label>
                        <select
                            value={gender}
                            onChange={e => { setGender(e.target.value); setError(''); }}
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 outline-none focus:ring-2 focus:ring-brand-indigo transition-all font-medium"
                        >
                            <option value="all">All Genders</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                    </div>

                    {/* Download Button — aligned with selects */}
                    <div className="flex items-end">
                        <button
                            onClick={handleDownload}
                            disabled={isDownloading}
                            className="w-full flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-bold bg-brand-indigo hover:bg-brand-indigo/90 text-white disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-sm shadow-brand-indigo/20"
                        >
                            {isDownloading ? (
                                <><Loader2 className="w-4 h-4 animate-spin" /> Generating PDF...</>
                            ) : (
                                <><Download className="w-4 h-4" /> Download PDF</>
                            )}
                        </button>
                    </div>
                </div>

                {/* Error */}
                {error && (
                    <div className="px-4 py-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm font-bold">
                        {error}
                    </div>
                )}

                {/* Active filter preview */}
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-slate-400" />
                    <span className="text-xs text-slate-500 font-medium">
                        Will download: <span className="font-bold text-slate-700">{filterLabel}</span> profiles
                        {' '}(all &amp; unpublished included)
                    </span>
                </div>
            </div>

            {/* Info box */}
            <div className="bg-amber-50 rounded-2xl border border-amber-200 p-5">
                <p className="text-sm font-bold text-amber-800 mb-1">
                    ⚠️ Confidential — Admin Use Only
                </p>
                <p className="text-xs text-amber-700 leading-relaxed font-medium">
                    This PDF contains sensitive contact information (phone numbers and postal addresses).
                    Please handle it responsibly and do not share it outside your organisation.
                </p>
            </div>
        </div>
    );
};

export default AdminReports;
