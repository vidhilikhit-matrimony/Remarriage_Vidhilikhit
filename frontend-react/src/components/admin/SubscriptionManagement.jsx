import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Check, X, Loader2, Eye, AlertTriangle, ChevronLeft, ChevronRight, Gift } from 'lucide-react';
import { useConfirm } from '../ConfirmContext';
import api from '../../services/api';

const SubscriptionManagement = () => {
    const [payments, setPayments] = useState([]);
    const confirm = useConfirm();
    const [recentPayments, setRecentPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingRecent, setLoadingRecent] = useState(false);
    const [processingId, setProcessingId] = useState(null);
    const [verifyModal, setVerifyModal] = useState(null);
    const [overrideViews, setOverrideViews] = useState('');
    const [adminNotes, setAdminNotes] = useState('');

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);

    // ── Admin-granted records section ───────────────────────────────
    const [adminGrants, setAdminGrants] = useState([]);
    const [loadingGrants, setLoadingGrants] = useState(false);
    const [grantsPage, setGrantsPage] = useState(1);
    const [grantsTotalPages, setGrantsTotalPages] = useState(1);
    const [grantsTotalRecords, setGrantsTotalRecords] = useState(0);

    useEffect(() => {
        fetchPendingPayments();
    }, []);

    useEffect(() => {
        fetchRecentPayments(page);
    }, [page]);

    useEffect(() => {
        fetchAdminGrants(grantsPage);
    }, [grantsPage]);

    const fetchPendingPayments = async () => {
        setLoading(true);
        try {
            const res = await api.get('/subscriptions/admin/pending');
            if (res.success) setPayments(res.data);
        } catch (error) {
            toast.error('Failed to fetch pending payments');
        } finally {
            setLoading(false);
        }
    };

    const fetchRecentPayments = async (pageNum) => {
        setLoadingRecent(true);
        try {
            const res = await api.get(`/subscriptions/admin/recent-approved?page=${pageNum}&limit=10`);
            if (res.success) {
                setRecentPayments(res.data);
                setTotalPages(res.totalPages || 1);
                setTotalRecords(res.totalRecords || res.data.length);
            }
        } catch (error) {
            toast.error('Failed to fetch recent payments');
        } finally {
            setLoadingRecent(false);
        }
    };

    const fetchAdminGrants = async (pageNum) => {
        setLoadingGrants(true);
        try {
            const res = await api.get(`/admin/subscriptions/admin-granted?page=${pageNum}&limit=10`);
            if (res.success) {
                setAdminGrants(res.data);
                setGrantsTotalPages(res.totalPages || 1);
                setGrantsTotalRecords(res.totalRecords || res.data.length);
            }
        } catch (error) {
            toast.error('Failed to fetch admin-granted records');
        } finally {
            setLoadingGrants(false);
        }
    };

    const handleVerify = async (status) => {
        if (!verifyModal) return;
        setProcessingId(verifyModal.id);
        try {
            const response = await api.post(`/subscriptions/admin/verify/${verifyModal.id}`, {
                status,
                adminNotes,
                overrideViews: status === 'approved' && overrideViews ? overrideViews : undefined
            });

            if (response.success) {
                toast.success(response.message);
                setPayments(prev => prev.filter(p => p._id !== verifyModal.id));
                setVerifyModal(null);
                setOverrideViews('');
                setAdminNotes('');
                if (status === 'approved') {
                    if (page === 1) fetchRecentPayments(1);
                    else setPage(1);
                }
            } else {
                toast.error(response.message);
            }
        } catch (error) {
            toast.error('Failed to verify payment');
        } finally {
            setProcessingId(null);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center p-8">
                <Loader2 className="w-8 h-8 animate-spin text-brand-indigo" />
            </div>
        );
    }

    return (
        <div className="space-y-12">

            {/* ── Pending Payments Section ─────────────────────── */}
            <div>
                <h2 className="text-xl font-black font-serif text-slate-900 mb-6 flex items-center gap-3">
                    Pending Approvals
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full border border-slate-200">
                        {payments.length} {payments.length === 1 ? 'Record' : 'Records'}
                    </span>
                </h2>
                {payments.length === 0 ? (
                    <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-slate-200">
                        <Check className="w-12 h-12 text-emerald-500 mx-auto mb-3 bg-emerald-50 rounded-full p-2" />
                        <h3 className="text-lg font-bold text-slate-900">No pending requests</h3>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {payments.map((payment) => (
                            <div key={payment._id} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col lg:flex-row gap-6">
                                {/* Screenshot */}
                                <div className="lg:w-1/4 flex-shrink-0">
                                    <div className="relative group cursor-pointer" onClick={() => window.open(payment.screenshotUrl, '_blank')}>
                                        <img
                                            src={payment.screenshotUrl}
                                            alt="Payment Screenshot"
                                            className="w-full h-48 object-cover rounded-xl border border-slate-200"
                                        />
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                                            <Eye className="w-6 h-6 text-white" />
                                            <span className="text-white ml-2 font-bold">View Full</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Details */}
                                <div className="flex-1 space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-lg text-slate-900">
                                                {payment.userId?.firstName && payment.userId?.lastName ? `${payment.userId.firstName} ${payment.userId.lastName}` : (payment.userId?.email || 'Unknown User')}
                                            </h3>
                                            <p className="text-slate-500 text-sm font-medium">{payment.userId?.email}</p>
                                            <p className="text-xs text-slate-400 font-mono mt-1 font-bold">ID: {payment.userId?._id}</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-2xl font-black text-brand-indigo">₹{payment.amount}</div>
                                            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-indigo/10 text-brand-indigo capitalize mt-1 border border-brand-indigo/20">
                                                {payment.planId} Plan
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                                        <div>
                                            <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">Transaction ID</span>
                                            <p className="text-slate-900 font-mono font-bold mt-0.5">{payment.transactionDetails}</p>
                                        </div>
                                        <div>
                                            <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">Requested At</span>
                                            <p className="text-slate-900 text-sm font-medium mt-0.5">
                                                {new Date(payment.requestedAt).toLocaleString()}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-3 pt-2">
                                        <button
                                            onClick={() => {
                                                setVerifyModal({ id: payment._id, planViews: payment.planViews });
                                                setOverrideViews((payment.planViews || '').toString());
                                            }}
                                            className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                                        >
                                            <Check className="w-4 h-4" /> Approve
                                        </button>
                                        <button
                                            onClick={async () => {
                                                const rejectConfirmed = await confirm({
                                                    message: 'Are you sure you want to reject this payment?',
                                                    type: 'danger'
                                                });
                                                if (rejectConfirmed) {
                                                    setVerifyModal({ id: payment._id, reject: true });
                                                }
                                            }}
                                            className="flex-1 bg-rose-100 hover:bg-rose-200 text-rose-700 px-4 py-2 rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
                                        >
                                            <X className="w-4 h-4" /> Reject
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* ── All Approved Subscriptions (with payment) ────── */}
            {recentPayments.length > 0 && (
                <div>
                    <h2 className="text-xl font-black font-serif text-slate-900 mb-6 flex items-center gap-3">
                        All Approved Subscriptions
                        <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full border border-slate-200">
                            {totalRecords} {totalRecords === 1 ? 'Record' : 'Records'}
                        </span>
                    </h2>

                    {loadingRecent ? (
                        <div className="flex justify-center p-8">
                            <Loader2 className="w-8 h-8 animate-spin text-brand-indigo" />
                        </div>
                    ) : (
                        <div className="grid gap-6">
                            {recentPayments.map((payment) => (
                                <div key={payment._id} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col lg:flex-row gap-6 opacity-75 hover:opacity-100 transition-opacity">
                                    {/* Screenshot */}
                                    <div className="lg:w-1/4 flex-shrink-0">
                                        <div className="relative group cursor-pointer" onClick={() => window.open(payment.screenshotUrl, '_blank')}>
                                            <img
                                                src={payment.screenshotUrl}
                                                alt="Payment Screenshot"
                                                className="w-full h-48 object-cover rounded-xl border border-slate-200 grayscale group-hover:grayscale-0 transition-all"
                                            />
                                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                                                <Eye className="w-6 h-6 text-white" />
                                                <span className="text-white ml-2 font-bold">View Full</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 space-y-4">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-bold text-lg text-slate-900">
                                                    {payment.userId?.firstName && payment.userId?.lastName ? `${payment.userId.firstName} ${payment.userId.lastName}` : (payment.userId?.email || 'Unknown User')}
                                                </h3>
                                                <p className="text-slate-500 text-sm font-medium">{payment.userId?.email}</p>
                                                <p className="text-xs text-slate-400 font-mono mt-1 font-bold">ID: {payment.userId?._id}</p>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-2xl font-black text-brand-indigo">₹{payment.amount}</div>
                                                <div className="inline-flex flex-col items-end mt-1">
                                                    <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 capitalize border border-emerald-200">
                                                        <Check className="w-3 h-3 mr-1" /> Approved
                                                    </div>
                                                    <span className="text-xs font-bold text-slate-600 mt-2">
                                                        {payment.grantedViews || payment.planViews} Views Granted
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                                            <div>
                                                <span className="text-xs text-slate-500 uppercase tracking-wider font-bold block mb-0.5">Transaction ID</span>
                                                <p className="text-slate-900 font-mono font-bold">{payment.transactionDetails}</p>
                                            </div>
                                            <div>
                                                <span className="text-xs text-slate-500 uppercase tracking-wider font-bold block mb-0.5">Approved At</span>
                                                <p className="text-slate-900 text-sm font-medium">
                                                    {new Date(payment.processedAt || payment.updatedAt).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>

                                        {payment.adminNotes && (
                                            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                                                <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block mb-1">Admin Notes:</span>
                                                <p className="text-sm text-slate-700 font-medium">{payment.adminNotes}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="mt-8 flex justify-center items-center gap-2">
                            <button
                                onClick={() => { setPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                disabled={page === 1}
                                className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronLeft className="w-5 h-5 text-slate-500" />
                            </button>
                            <span className="text-sm font-bold text-slate-700 px-4">
                                Page {page} of {totalPages}
                            </span>
                            <button
                                onClick={() => { setPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                disabled={page === totalPages}
                                className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronRight className="w-5 h-5 text-slate-500" />
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* ── Approved without Payment (Admin Grants) ─────── */}
            <div>
                <h2 className="text-xl font-black font-serif text-slate-900 mb-6 flex items-center gap-3">
                    <Gift className="w-5 h-5 text-violet-500" />
                    Approved without Payment
                    <span className="px-2.5 py-1 bg-violet-50 text-violet-600 text-xs font-semibold rounded-full border border-violet-200">
                        {grantsTotalRecords} {grantsTotalRecords === 1 ? 'Record' : 'Records'}
                    </span>
                </h2>

                {loadingGrants ? (
                    <div className="flex justify-center p-8">
                        <Loader2 className="w-8 h-8 animate-spin text-violet-500" />
                    </div>
                ) : adminGrants.length === 0 ? (
                    <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-violet-100">
                        <Gift className="w-12 h-12 text-violet-300 mx-auto mb-3" />
                        <h3 className="text-lg font-bold text-slate-900">No admin-granted unlocks yet</h3>
                        <p className="text-slate-500 text-sm mt-1 font-medium">
                            Use the <span className="text-violet-600 font-bold">🎁 gift icon</span> on any active profile in the Profiles tab to grant unlocks.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {adminGrants.map((grant) => (
                            <div
                                key={grant._id}
                                className="bg-white rounded-2xl shadow-sm border border-violet-100 p-5 flex flex-col sm:flex-row gap-4 items-start"
                            >
                                {/* Icon */}
                                <div className="w-11 h-11 rounded-full bg-violet-100 flex items-center justify-center flex-shrink-0">
                                    <Gift className="w-5 h-5 text-violet-600" />
                                </div>

                                {/* Main info */}
                                <div className="flex-1 space-y-3 min-w-0">
                                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                                        <div>
                                            <h3 className="font-bold text-slate-900 text-base leading-tight">
                                                {grant.userId?.firstName && grant.userId?.lastName
                                                    ? `${grant.userId.firstName} ${grant.userId.lastName}`
                                                    : grant.userId?.email || 'Unknown User'}
                                            </h3>
                                            <p className="text-slate-500 text-sm font-medium">{grant.userId?.email}</p>
                                            <p className="text-xs text-slate-400 font-mono mt-0.5 font-bold">ID: {grant.userId?._id}</p>
                                        </div>
                                        <div className="flex flex-col items-end gap-1">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-sm font-bold whitespace-nowrap border border-violet-200">
                                                <Gift className="w-3.5 h-3.5" />
                                                +{grant.grantedViews} Unlocks
                                            </span>
                                            <span className="text-xs text-slate-400 font-bold">
                                                {new Date(grant.processedAt || grant.createdAt).toLocaleString()}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100 text-sm">
                                        <div>
                                            <span className="text-xs text-slate-400 uppercase tracking-wider font-bold block mb-0.5">Granted by</span>
                                            <p className="text-slate-700 font-bold">
                                                {grant.adminId?.firstName && grant.adminId?.lastName
                                                    ? `${grant.adminId.firstName} ${grant.adminId.lastName}`
                                                    : grant.adminId?.email || 'Admin'}
                                            </p>
                                        </div>
                                        {grant.adminNotes && (
                                            <div>
                                                <span className="text-xs text-slate-400 uppercase tracking-wider font-bold block mb-0.5">Notes</span>
                                                <p className="text-slate-700 font-medium">{grant.adminNotes}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination for admin grants */}
                {grantsTotalPages > 1 && (
                    <div className="mt-6 flex justify-center items-center gap-2">
                        <button
                            onClick={() => { setGrantsPage(p => Math.max(1, p - 1)); }}
                            disabled={grantsPage === 1}
                            className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-5 h-5 text-slate-500" />
                        </button>
                        <span className="text-sm font-bold text-slate-700 px-4">
                            Page {grantsPage} of {grantsTotalPages}
                        </span>
                        <button
                            onClick={() => { setGrantsPage(p => Math.min(grantsTotalPages, p + 1)); }}
                            disabled={grantsPage === grantsTotalPages}
                            className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronRight className="w-5 h-5 text-slate-500" />
                        </button>
                    </div>
                )}
            </div>

            {/* ── Verification Modal ───────────────────────────── */}
            {verifyModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
                        <h3 className="text-xl font-black font-serif text-slate-900 mb-4">
                            {verifyModal.reject ? 'Reject Payment' : 'Approve Payment'}
                        </h3>

                        {!verifyModal.reject && (
                            <div className="mb-4">
                                <label className="label mb-2 block">
                                    Profiles to Unlock
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        inputMode="numeric"
                                        value={overrideViews}
                                        onChange={(e) => {
                                            let val = e.target.value.replace(/[^0-9]/g, '');
                                            if (val.length > 3) val = val.slice(0, 3);
                                            if (val !== '' && parseInt(val) > 999) val = '999';
                                            setOverrideViews(val);
                                        }}
                                        className="input pr-16"
                                        placeholder="e.g. 50"
                                    />
                                    <span className="absolute right-3 top-2.5 text-sm text-slate-400">
                                        views
                                    </span>
                                </div>
                                <p className="text-xs text-green-600 mt-2 flex items-center gap-1 font-semibold">
                                    <AlertTriangle className="w-3 h-3" />
                                    (Max you can give {verifyModal.planViews > 999 ? verifyModal.planViews : '999'} profiles to unlock if you override number)
                                </p>
                                {overrideViews && Number(overrideViews) !== Number(verifyModal.planViews) && (
                                    <p className="text-xs text-rose-500 mt-2 font-semibold bg-rose-50 p-2 rounded border border-rose-100">
                                        Warning: You are overriding the subscribed limit. The user is entitled to only {verifyModal.planViews} profiles as per the current subscription payment.
                                    </p>
                                )}
                            </div>
                        )}

                        <div className="mb-6">
                            <label className="label mb-2 block">
                                Admin Notes (Optional)
                            </label>
                            <textarea
                                value={adminNotes}
                                onChange={(e) => setAdminNotes(e.target.value)}
                                placeholder={verifyModal.reject ? 'Reason for rejection...' : 'Any internal notes...'}
                                className="input min-h-[80px]"
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => {
                                    setVerifyModal(null);
                                    setOverrideViews('');
                                    setAdminNotes('');
                                }}
                                className="flex-1 btn bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => handleVerify(verifyModal.reject ? 'rejected' : 'approved')}
                                disabled={processingId === verifyModal.id}
                                className={`flex-1 btn font-bold flex items-center justify-center ${verifyModal.reject ? 'bg-rose-600 hover:bg-rose-700 text-white' : 'bg-brand-indigo hover:bg-brand-indigo/90 text-white shadow-sm shadow-brand-indigo/20'}`}
                            >
                                {processingId === verifyModal.id ? (
                                    <Loader2 className="w-5 h-5 animate-spin mx-auto" />
                                ) : (
                                    verifyModal.reject ? 'Confirm Reject' : 'Confirm Approve'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SubscriptionManagement;
