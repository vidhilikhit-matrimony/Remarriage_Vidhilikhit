import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Shield, Loader2, Check, X, FileEdit, ArchiveRestore } from 'lucide-react';
import { toast } from 'sonner';
import api from '../../services/api';

const AdminPlanManagement = ({ onSuccess }) => {
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPlan, setEditingPlan] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        amount: '',
        views: '',
        color: 'bg-blue-500',
        popular: false,
        isActive: true
    });

    const COLOR_OPTIONS = [
        { label: 'Blue', value: 'bg-blue-500' },
        { label: 'Purple', value: 'bg-purple-500' },
        { label: 'Amber', value: 'bg-amber-500' },
        { label: 'Emerald', value: 'bg-emerald-500' },
        { label: 'Rose', value: 'bg-rose-500' }
    ];

    const fetchPlans = async () => {
        try {
            setLoading(true);
            const response = await api.get('/plans/admin');
            setPlans(response.data || []);
        } catch (error) {
            toast.error('Failed to fetch subscription plans');
            console.error('Fetch Plans Error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPlans();
    }, []);

    const handleOpenModal = (plan = null) => {
        if (plan) {
            setEditingPlan(plan);
            setFormData({
                name: plan.name,
                amount: plan.amount,
                views: plan.views,
                color: plan.color || 'bg-blue-500',
                popular: plan.popular || false,
                isActive: plan.isActive !== false
            });
        } else {
            setEditingPlan(null);
            setFormData({
                name: '',
                amount: '',
                views: '',
                color: 'bg-blue-500',
                popular: false,
                isActive: true
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.name.trim() === '' || formData.amount === '' || formData.views === '') {
            toast.error('Please fill in all required fields');
            return;
        }

        try {
            setSubmitting(true);
            const payload = {
                ...formData,
                amount: Number(formData.amount),
                views: Number(formData.views)
            };
            let response;
            if (editingPlan) {
                response = await api.put(`/plans/admin/${editingPlan._id}`, payload);
            } else {
                response = await api.post('/plans/admin', payload);
            }

            // Axios implicitly parses the structure but wrapped our success structure into data
            if (response.data?.success || response.success) {
                toast.success(editingPlan ? 'Plan updated successfully' : 'Plan created successfully');
                setIsModalOpen(false);
                fetchPlans();
                if (onSuccess) onSuccess();
            } else {
                throw new Error(response.data?.message || response.message || 'Failed to save plan');
            }

        } catch (error) {
            console.error('Save Plan Error:', error);
            toast.error(error.response?.data?.message || 'Failed to save plan');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex bg-white rounded-2xl p-8 border border-slate-200 min-h-[300px] justify-center items-center">
                <Loader2 className="w-8 h-8 animate-spin text-brand-indigo" />
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-xl font-black font-serif text-slate-900 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-brand-indigo" />
                        Subscription Plans Management
                        <span className="ml-2 px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full border border-slate-200">
                            {plans.length} {plans.length === 1 ? 'Plan' : 'Plans'}
                        </span>
                    </h2>
                    <p className="text-slate-500 font-medium text-sm mt-1">Create, edit, and configure the pricing plans available to users</p>
                </div>

                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 px-4 py-2 bg-brand-indigo hover:bg-brand-indigo/90 text-white rounded-lg transition-colors font-bold text-sm shadow-sm shadow-brand-indigo/20"
                >
                    <Plus className="w-4 h-4" />
                    Create New Plan
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-200">
                            <th className="p-4 font-bold text-slate-700 uppercase tracking-wider text-xs">Plan Name</th>
                            <th className="p-4 font-bold text-slate-700 uppercase tracking-wider text-xs">Price (₹)</th>
                            <th className="p-4 font-bold text-slate-700 uppercase tracking-wider text-xs">Profile Unlocks</th>
                            <th className="p-4 font-bold text-slate-700 uppercase tracking-wider text-xs">Status</th>
                            <th className="p-4 font-bold text-slate-700 uppercase tracking-wider text-xs">Highlights</th>
                            <th className="p-4 font-bold text-slate-700 uppercase tracking-wider text-xs text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {plans.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="p-8 text-center text-slate-500 font-medium">
                                    No subscription plans defined. Create one to get started.
                                </td>
                            </tr>
                        ) : (
                            plans.map(plan => (
                                <tr key={plan._id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                    <td className="p-4">
                                        <div className="font-bold text-slate-900 flex items-center gap-2">
                                            <span className={`w-3 h-3 rounded-full ${plan.color || 'bg-slate-500'}`}></span>
                                            {plan.name}
                                        </div>
                                    </td>
                                    <td className="p-4 font-black text-slate-700">₹{plan.amount}</td>
                                    <td className="p-4">
                                        <span className="bg-brand-indigo/10 text-brand-indigo px-2 py-1 rounded-md text-xs font-bold border border-brand-indigo/20">
                                            {plan.views} profiles
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        {plan.isActive ? (
                                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                                                <Check className="w-3 h-3" /> Active
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
                                                <ArchiveRestore className="w-3 h-3" /> Disabled
                                            </span>
                                        )}
                                    </td>
                                    <td className="p-4">
                                        {plan.popular && (
                                            <span className="text-xs font-bold text-brand-teal bg-brand-teal/10 px-2 py-1 rounded-md border border-brand-teal/20">
                                                Most Popular
                                            </span>
                                        )}
                                    </td>
                                    <td className="p-4 text-right">
                                        <button
                                            onClick={() => handleOpenModal(plan)}
                                            className="p-2 text-slate-400 hover:text-brand-indigo hover:bg-brand-indigo/10 rounded-lg transition-colors"
                                            title="Edit Plan"
                                        >
                                            <FileEdit className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Create/Edit Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                    <div className="bg-white rounded-[2rem] w-full max-w-lg shadow-2xl relative animate-fade-in overflow-hidden border border-slate-200">
                        <div className="border-b border-slate-200 p-6 pt-8 bg-slate-50">
                            <h2 className="text-xl font-black text-slate-900 font-serif flex items-center gap-2">
                                <Edit2 className="w-5 h-5 text-brand-indigo" />
                                {editingPlan ? 'Edit Subscription Plan' : 'Create New Plan'}
                            </h2>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute right-4 top-4 p-2 text-slate-400 hover:text-brand-indigo rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Plan Name *</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="e.g. Premium Plan"
                                    className="w-full px-4 py-2 border border-slate-300 bg-white rounded-xl text-slate-900 font-medium focus:ring-2 focus:ring-brand-indigo outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Price (₹) *</label>
                                    <input
                                        type="number"
                                        required
                                        min="0"
                                        value={formData.amount}
                                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                        placeholder="e.g. 1500"
                                        className="w-full px-4 py-2 border border-slate-300 bg-white rounded-xl text-slate-900 font-medium focus:ring-2 focus:ring-brand-indigo outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Profile Unlocks *</label>
                                    <input
                                        type="number"
                                        required
                                        min="1"
                                        value={formData.views}
                                        onChange={(e) => setFormData({ ...formData, views: e.target.value })}
                                        placeholder="e.g. 50"
                                        className="w-full px-4 py-2 border border-slate-300 bg-white rounded-xl text-slate-900 font-medium focus:ring-2 focus:ring-brand-indigo outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Badge Color Theme</label>
                                <div className="flex gap-2">
                                    {COLOR_OPTIONS.map(color => (
                                        <button
                                            key={color.value}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, color: color.value })}
                                            className={`w-8 h-8 rounded-full ${color.value} transition-transform ${formData.color === color.value ? 'ring-2 ring-offset-2 ring-slate-800 scale-110 shadow-sm' : 'hover:scale-110'}`}
                                            title={color.label}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center gap-6 pt-2">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.popular}
                                        onChange={(e) => setFormData({ ...formData, popular: e.target.checked })}
                                        className="w-4 h-4 text-brand-indigo rounded border-slate-300 focus:ring-brand-indigo"
                                    />
                                    <span className="text-sm font-bold text-slate-700">Mark as "Most Popular"</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.isActive}
                                        onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                                        className="w-4 h-4 text-brand-indigo rounded border-slate-300 focus:ring-brand-indigo"
                                    />
                                    <span className="text-sm font-bold text-slate-700">Active (Visible to users)</span>
                                </label>
                            </div>

                            <div className="flex gap-3 pt-6 border-t border-slate-200">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 px-4 py-2 font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="flex-1 px-4 py-2 font-bold text-white bg-brand-indigo hover:bg-brand-indigo/90 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-brand-indigo/20"
                                >
                                    {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving</> : 'Save Plan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPlanManagement;
