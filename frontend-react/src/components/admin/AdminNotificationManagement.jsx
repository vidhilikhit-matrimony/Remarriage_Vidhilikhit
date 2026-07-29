import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Bell, Megaphone, Trash2, Loader2, Info, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { getActiveGlobalNotification, createGlobalNotification, disableGlobalNotification } from '../../services/notificationService';

const AdminNotificationManagement = () => {
    const [message, setMessage] = useState('');
    const [type, setType] = useState('info');
    const [activeNotification, setActiveNotification] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);

    const fetchActiveNotification = async () => {
        try {
            setIsFetching(true);
            const response = await getActiveGlobalNotification();
            setActiveNotification(response.data);
        } catch (error) {
            console.error('Error fetching notification:', error);
            toast.error('Failed to load active notification');
        } finally {
            setIsFetching(false);
        }
    };

    useEffect(() => {
        fetchActiveNotification();
    }, []);

    const handleBroadcast = async (e) => {
        e.preventDefault();
        if (!message.trim()) {
            toast.error('Please enter a message to broadcast');
            return;
        }

        try {
            setIsLoading(true);
            await createGlobalNotification({ message: message.trim(), type });
            toast.success('Notification broadcasted successfully!');
            setMessage('');
            setType('info');
            fetchActiveNotification();
        } catch (error) {
            console.error('Error broadcasting notification:', error);
            toast.error(error.response?.data?.message || 'Failed to broadcast notification');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDisable = async () => {
        if (!window.confirm('Are you sure you want to disable the current active notification?')) {
            return;
        }

        try {
            setIsLoading(true);
            await disableGlobalNotification();
            toast.success('Notification disabled successfully!');
            setActiveNotification(null);
        } catch (error) {
            console.error('Error disabling notification:', error);
            toast.error('Failed to disable notification');
        } finally {
            setIsLoading(false);
        }
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case 'info': return <Info className="w-5 h-5 text-blue-500" />;
            case 'warning': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
            case 'success': return <CheckCircle className="w-5 h-5 text-emerald-500" />;
            case 'error': return <XCircle className="w-5 h-5 text-rose-500" />;
            default: return <Info className="w-5 h-5 text-blue-500" />;
        }
    };

    const getTypeStyles = (type) => {
        switch (type) {
            case 'info': return 'bg-blue-50 border-blue-200 text-blue-800';
            case 'warning': return 'bg-amber-50 border-amber-200 text-amber-800';
            case 'success': return 'bg-emerald-50 border-emerald-200 text-emerald-800';
            case 'error': return 'bg-rose-50 border-rose-200 text-rose-800';
            default: return 'bg-slate-50 border-slate-200 text-slate-800';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-serif font-black text-slate-900">Global Announcements</h2>
                    <p className="text-slate-500 text-sm font-bold mt-1">Broadcast messages to all users on the profiles page</p>
                </div>
                <div className="p-3 bg-brand-indigo/10 text-brand-indigo rounded-xl">
                    <Megaphone className="w-6 h-6" />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Create Notification Form */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <Bell className="w-5 h-5 text-brand-indigo" />
                        Create New Announcement
                    </h3>

                    <form onSubmit={handleBroadcast} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Message Type</label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {['info', 'success', 'warning', 'error'].map((t) => (
                                    <button
                                        key={t}
                                        type="button"
                                        onClick={() => setType(t)}
                                        className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                                            type === t 
                                                ? 'border-brand-indigo bg-brand-indigo/5' 
                                                : 'border-slate-100 hover:border-slate-200 bg-slate-50'
                                        }`}
                                    >
                                        {getTypeIcon(t)}
                                        <span className="text-[10px] uppercase font-bold mt-2 text-slate-600">{t}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Message Content</label>
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Enter the announcement message to broadcast..."
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo transition-all min-h-[120px] resize-none"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading || !message.trim()}
                            className="w-full flex items-center justify-center gap-2 bg-brand-indigo text-white py-3 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-brand-indigo/20"
                        >
                            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Megaphone className="w-4 h-4" />}
                            Broadcast Message
                        </button>
                        <p className="text-[10px] text-center text-slate-500 font-medium">
                            Broadcasting a new message will automatically replace any currently active announcement.
                        </p>
                    </form>
                </div>

                {/* Active Notification Status */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col">
                    <h3 className="font-bold text-slate-900 mb-4">Current Active Announcement</h3>
                    
                    <div className="flex-1 flex flex-col">
                        {isFetching ? (
                            <div className="flex-1 flex items-center justify-center py-12">
                                <Loader2 className="w-8 h-8 animate-spin text-brand-indigo/50" />
                            </div>
                        ) : activeNotification ? (
                            <div className={`flex-1 flex flex-col p-6 rounded-2xl border ${getTypeStyles(activeNotification.type)}`}>
                                <div className="flex items-start gap-3 mb-4">
                                    <div className="mt-0.5 bg-white/50 rounded-full p-1.5">
                                        {getTypeIcon(activeNotification.type)}
                                    </div>
                                    <div>
                                        <div className="text-[10px] uppercase font-bold tracking-wider opacity-70 mb-1">
                                            Currently Broadcasting
                                        </div>
                                        <p className="text-sm font-medium leading-relaxed">
                                            {activeNotification.message}
                                        </p>
                                    </div>
                                </div>
                                
                                <div className="mt-auto pt-4 border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                                    <div className="text-[10px] font-bold opacity-60">
                                        Posted on {new Date(activeNotification.createdAt).toLocaleDateString()}
                                    </div>
                                    <button
                                        onClick={handleDisable}
                                        disabled={isLoading}
                                        className="flex items-center gap-1.5 px-4 py-2 bg-white/50 hover:bg-white text-rose-600 rounded-lg text-xs font-bold transition-colors"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                        Revoke Announcement
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center py-12 text-center px-4 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                                    <Bell className="w-6 h-6 text-slate-300" />
                                </div>
                                <h4 className="text-slate-700 font-bold mb-1">No Active Announcements</h4>
                                <p className="text-slate-500 text-sm">
                                    There are currently no active announcements being shown to users.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminNotificationManagement;
