import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Shield, LayoutDashboard, Users, FileText, CreditCard, LogOut, FileDown, Image as ImageIcon, Bell } from 'lucide-react';
import { logout } from '../redux/slices/authSlice';
import api from '../services/api';
import AdminStats from '../components/admin/AdminStats';
import UserManagement from '../components/admin/UserManagement';
import ProfileManagement from '../components/admin/ProfileManagement';
import SubscriptionManagement from '../components/admin/SubscriptionManagement';
import AdminPlanManagement from '../components/admin/AdminPlanManagement';

import AdminReports from '../components/admin/AdminReports';
import AdminGalleryManagement from '../components/admin/AdminGalleryManagement';
import AdminNotificationManagement from '../components/admin/AdminNotificationManagement';

const AdminDashboard = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('overview');
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    const tabs = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'users', label: 'Users', icon: Users },
        { id: 'profiles', label: 'Profiles', icon: FileText },
        { id: 'reports', label: 'Reports', icon: FileDown },
        { id: 'gallery', label: 'Gallery', icon: ImageIcon },
        { id: 'announcements', label: 'Announcements', icon: Bell },
    ];

    return (
        <div className="min-h-screen bg-brand-cream py-8 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                            <Shield className="w-8 h-8 text-brand-indigo" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-serif font-black text-slate-900 tracking-tight">Admin Dashboard</h1>
                            <p className="text-slate-500 font-bold mt-1">Manage your application, users, and subscriptions</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 self-end md:self-auto w-full md:w-auto justify-end">

                        <button
                            onClick={() => setShowLogoutModal(true)}
                            className="flex items-center gap-2 px-5 py-2.5 bg-white text-slate-500 border border-slate-200 rounded-xl hover:bg-slate-50 hover:text-brand-rose hover:border-brand-rose/20 transition-all shadow-sm text-[10px] uppercase font-black tracking-widest"
                        >
                            <LogOut className="w-4 h-4" />
                            <span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex overflow-x-auto whitespace-nowrap gap-2 mb-8 bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm w-full md:w-fit hide-scrollbar">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex-shrink-0 ${activeTab === tab.id
                                ? 'bg-brand-indigo text-white shadow-md'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-brand-indigo'
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                    {activeTab === 'overview' && (
                        <>
                            <AdminStats />
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                                <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                                    <h3 className="font-serif font-black text-xl mb-4 text-slate-900">Recent Users & Profiles</h3>
                                    <p className="text-slate-500 text-sm font-bold">Select the "Users" or "Profiles" tab to view details.</p>
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'users' && <UserManagement />}

                    {activeTab === 'profiles' && <ProfileManagement />}

                    {/* {activeTab === 'subscriptions' && <SubscriptionManagement />} */}

                    {/* {activeTab === 'plans' && <AdminPlanManagement />} */}

                    {activeTab === 'reports' && <AdminReports />}
                    {activeTab === 'gallery' && <AdminGalleryManagement />}
                    {activeTab === 'announcements' && <AdminNotificationManagement />}
                </div>
            </div>

            {showLogoutModal && (
                <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex flex-col items-center justify-start pt-10 animate-in fade-in duration-200" onClick={() => setShowLogoutModal(false)}>
                    <div className="bg-white rounded-3xl p-6 w-11/12 max-w-md shadow-2xl border border-slate-100 mx-auto mt-20 sm:mt-0" onClick={(e) => e.stopPropagation()}>
                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-8">
                            <div className="w-12 h-12 shrink-0 bg-brand-rose/10 rounded-2xl flex items-center justify-center">
                                <LogOut className="w-6 h-6 text-brand-rose" />
                            </div>
                            <div className="flex-1 text-center sm:text-left mt-1">
                                <h2 className="text-xl font-serif font-black text-slate-900 mb-1">
                                    Confirm Logout
                                </h2>
                                <p className="text-sm font-medium text-slate-500">
                                    Are you sure you want to log out of your account?
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 justify-end w-full">
                            <button onClick={() => setShowLogoutModal(false)} className="px-5 py-2.5 w-full sm:w-auto rounded-xl text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-100 hover:bg-slate-200 transition-colors">Cancel</button>
                            <button onClick={handleLogout} className="flex-1 sm:flex-none px-5 py-2.5 w-full sm:w-auto rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-brand-rose hover:bg-rose-600 transition-colors shadow-md shadow-brand-rose/20">Log Out</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
