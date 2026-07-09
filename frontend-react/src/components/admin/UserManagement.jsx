import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Search, Lock, Unlock, Loader2, ChevronLeft, ChevronRight, Trash2, UserPlus, X, SortAsc, SortDesc } from 'lucide-react';
import { useConfirm } from '../ConfirmContext';
import api from '../../services/api';
import CustomSelect from '../common/CustomSelect';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const confirm = useConfirm();
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const [search, setSearch] = useState('');
    const [actionLoading, setActionLoading] = useState(null);

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [createForm, setCreateForm] = useState({ firstName: '', lastName: '', email: '', password: '', role: 'user' });
    const [createLoading, setCreateLoading] = useState(false);
    const [viewMode, setViewMode] = useState('all');

    // New Filter & Sort States
    const [sortField, setSortField] = useState('joined');
    const [sortOrder, setSortOrder] = useState('desc');
    const [statusFilter, setStatusFilter] = useState(''); // '', 'active', 'inactive'
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    useEffect(() => {
        fetchUsers();
    }, [page, search, viewMode, sortField, sortOrder, statusFilter, startDate, endDate]);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const queryParams = new URLSearchParams({
                page,
                limit: 10,
                ...(search && { search })
            });

            if (sortField) queryParams.append('sortField', sortField);
            if (sortOrder) queryParams.append('sortOrder', sortOrder);
            if (statusFilter) queryParams.append('status', statusFilter);
            if (startDate) queryParams.append('startDate', startDate);
            if (endDate) queryParams.append('endDate', endDate);

            if (viewMode === 'profile-users') queryParams.append('hasProfile', true);
            if (viewMode === 'non-profile-users') queryParams.append('hasProfile', false);

            const response = await api.get(`/admin/users?${queryParams}`);
            if (response.success) {
                setUsers(response.data);
                setTotalPages(response.totalPages);
                setTotalRecords(response.totalUsers || 0);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
            toast.error('Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();
        setCreateLoading(true);
        try {
            const response = await api.post('/admin/users', createForm);
            if (response.success) {
                toast.success('User created successfully');
                setShowCreateModal(false);
                setCreateForm({ firstName: '', lastName: '', email: '', password: '', role: 'user' });
                fetchUsers(); // Refresh the list
            }
        } catch (error) {
            console.error('Error creating user:', error);
            toast.error(error.message || 'Failed to create user');
        } finally {
            setCreateLoading(false);
        }
    };

    const handleStatusToggle = async (userId, currentStatus) => {
        const confirmToggle = await confirm({
            message: `Are you sure you want to ${currentStatus ? 'deactivate' : 'activate'} this user?`,
            type: currentStatus ? 'warning' : 'info'
        });
        if (!confirmToggle) return;

        setActionLoading(userId);
        try {
            const response = await api.put(`/admin/users/${userId}/status`, {
                isActive: !currentStatus
            });

            if (response.success) {
                toast.success(response.message);
                setUsers(users.map(u =>
                    u._id === userId ? { ...u, isActive: !currentStatus } : u
                ));
            }
        } catch (error) {
            console.error('Error updating user status:', error);
            toast.error('Failed to update user status');
        } finally {
            setActionLoading(null);
        }
    };

    const handleDeleteUser = async (user) => {
        const confirmDelete = await confirm({
            message: `Are you absolutely sure you want to permanently delete the user "${user.firstName} ${user.lastName}"?\n\nThis action cannot be undone and will delete all their profiles and data.`,
            type: 'danger'
        });

        if (!confirmDelete) return;

        setActionLoading(user._id);
        try {
            const response = await api.delete(`/admin/users/${user._id}`);
            if (response.success) {
                toast.success(response.message || 'User deleted successfully');
                // Remove user from current table state
                setUsers(users.filter(u => u._id !== user._id));
            }
        } catch (error) {
            console.error('Error deleting user:', error);
            toast.error(error.message || 'Failed to delete user');
        } finally {
            setActionLoading(null);
        }
    };

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            setPage(1); // Reset to page 1 on search
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    const handleSort = (field) => {
        if (sortField === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortOrder('asc');
        }
        setPage(1);
    };

    const renderSortIcon = (field) => {
        if (sortField !== field) return null;
        return sortOrder === 'asc' ? <SortAsc className="w-4 h-4 inline ml-1" /> : <SortDesc className="w-4 h-4 inline ml-1" />;
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            {/* Header / Search */}
            <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                    <div className="flex items-center gap-3">
                        <h2 className="text-lg font-black font-serif text-slate-900">User Management</h2>
                        <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full border border-slate-200">
                            {totalRecords} {totalRecords === 1 ? 'Record' : 'Records'}
                        </span>
                    </div>
                    <div className="hidden sm:flex bg-slate-100 p-1 rounded-lg ml-4">
                        <button
                            onClick={() => { setViewMode('all'); setPage(1); }}
                            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${viewMode === 'all' ? 'bg-white shadow-sm text-slate-900 font-bold' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            All Users
                        </button>
                        <button
                            onClick={() => { setViewMode('profile-users'); setPage(1); }}
                            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${viewMode === 'profile-users' ? 'bg-white shadow-sm text-slate-900 font-bold' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            Profile Users
                        </button>
                        <button
                            onClick={() => { setViewMode('non-profile-users'); setPage(1); }}
                            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${viewMode === 'non-profile-users' ? 'bg-white shadow-sm text-slate-900 font-bold' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            Non-Profile Users
                        </button>
                    </div>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto mt-4 sm:mt-0 justify-between sm:justify-end">
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="flex items-center gap-2 px-3 py-1.5 bg-brand-indigo hover:bg-brand-indigo/90 text-white text-sm font-bold rounded-lg transition-colors shadow-sm shadow-brand-indigo/20"
                    >
                        <UserPlus className="w-4 h-4" />
                        <span className="hidden sm:inline">Create User</span>
                    </button>
                </div>
            </div>

            {/* Mobile View Tabs */}
            <div className="sm:hidden p-4 border-b border-slate-200 bg-slate-50/50">
                <div className="flex bg-slate-100 p-1 rounded-lg overflow-x-auto scrollbar-hide">
                    <button
                        onClick={() => { setViewMode('all'); setPage(1); }}
                        className={`whitespace-nowrap flex-1 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${viewMode === 'all' ? 'bg-white shadow-sm text-slate-900 font-bold' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => { setViewMode('profile-users'); setPage(1); }}
                        className={`whitespace-nowrap flex-1 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${viewMode === 'profile-users' ? 'bg-white shadow-sm text-slate-900 font-bold' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Profile Users
                    </button>
                    <button
                        onClick={() => { setViewMode('non-profile-users'); setPage(1); }}
                        className={`whitespace-nowrap flex-1 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${viewMode === 'non-profile-users' ? 'bg-white shadow-sm text-slate-900 font-bold' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Non-Profile
                    </button>
                </div>
            </div>

            <div className="p-4 border-b border-slate-200 flex flex-col xl:flex-row gap-4 justify-between">
                <div className="relative w-full xl:w-64 shrink-0">
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-brand-indigo outline-none transition-all font-medium"
                    />
                    <Search className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center xl:justify-end w-full">
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        <label className="text-sm font-bold text-slate-700 whitespace-nowrap">Status:</label>
                        <select
                            value={statusFilter}
                            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
                            className="w-full sm:w-auto px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-brand-indigo outline-none font-medium"
                        >
                            <option value="">All</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 w-full sm:w-auto">
                        <label className="text-sm font-bold text-slate-700 whitespace-nowrap">Joined Between:</label>
                        <div className="flex items-center gap-2 w-full">
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => { setStartDate(e.target.value); setPage(1); }}
                                className="w-full sm:w-auto px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-brand-indigo outline-none font-medium"
                            />
                            <span className="text-slate-500 font-bold">to</span>
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => { setEndDate(e.target.value); setPage(1); }}
                                className="w-full sm:w-auto px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-brand-indigo outline-none font-medium"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-500 font-bold text-xs uppercase tracking-wider">
                        <tr>
                            <th
                                className="px-6 py-3 whitespace-nowrap font-semibold cursor-pointer hover:bg-slate-100 transition-colors"
                                onClick={() => handleSort('name')}
                            >
                                <div className="flex items-center">
                                    User {renderSortIcon('name')}
                                </div>
                            </th>
                            <th className="px-6 py-3 whitespace-nowrap font-semibold">Role</th>
                            <th
                                className="px-6 py-3 whitespace-nowrap font-semibold cursor-pointer hover:bg-slate-100 transition-colors"
                                onClick={() => handleSort('status')}
                            >
                                <div className="flex items-center">
                                    Status {renderSortIcon('status')}
                                </div>
                            </th>
                            <th
                                className="px-6 py-3 whitespace-nowrap font-semibold cursor-pointer hover:bg-slate-100 transition-colors"
                                onClick={() => handleSort('joined')}
                            >
                                <div className="flex items-center">
                                    Joined {renderSortIcon('joined')}
                                </div>
                            </th>
                            <th className="px-6 py-3 whitespace-nowrap font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                        {loading ? (
                            <tr>
                                <td colSpan="5" className="px-6 py-8 text-center">
                                    <Loader2 className="w-6 h-6 animate-spin mx-auto text-brand-indigo" />
                                </td>
                            </tr>
                        ) : users.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="px-6 py-8 text-center text-slate-500 font-medium">
                                    No users found matching your criteria.
                                </td>
                            </tr>
                        ) : (
                            users.map((user) => (
                                <tr key={user._id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div>
                                            <p className="font-bold text-slate-900">{user.firstName} {user.lastName}</p>
                                            <p className="text-sm text-slate-500 font-medium">{user.email}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${user.role === 'admin'
                                            ? 'bg-violet-100 text-violet-800'
                                            : 'bg-brand-indigo/10 text-brand-indigo'
                                            }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${user.isActive
                                            ? 'bg-emerald-100 text-emerald-800'
                                            : 'bg-rose-100 text-rose-800'
                                            }`}>
                                            {user.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-medium">
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => handleToggleStatus(user._id, user.isActive)}
                                                disabled={actionLoading === user._id || user.role === 'admin'}
                                                className={`p-2 rounded-lg transition-colors ${user.isActive
                                                    ? 'text-rose-600 hover:bg-rose-50'
                                                    : 'text-emerald-600 hover:bg-emerald-50'
                                                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                                                title={user.isActive ? "Deactivate User" : "Activate User"}
                                            >
                                                {actionLoading === user._id ? (
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                ) : user.isActive ? (
                                                    <Lock className="w-4 h-4" />
                                                ) : (
                                                    <Unlock className="w-4 h-4" />
                                                )}
                                            </button>
                                            <button
                                                onClick={() => handleDeleteUser(user)}
                                                disabled={actionLoading === user._id || user.role === 'admin'}
                                                className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                title="Delete User"
                                            >
                                                {actionLoading === user._id ? (
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                ) : (
                                                    <Trash2 className="w-4 h-4" />
                                                )}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {
                totalPages > 1 && (
                    <div className="p-4 border-t border-slate-200 flex justify-center items-center gap-2">
                        <button
                            onClick={() => { setPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                            disabled={page === 1}
                            className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-5 h-5 text-slate-500" />
                        </button>
                        <span className="text-sm font-bold text-slate-700">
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
                )
            }

            {/* Create User Modal */}
            {
                showCreateModal && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                        <div className="bg-white rounded-[2rem] shadow-xl w-full max-w-md overflow-hidden animate-fade-in border border-slate-200">
                            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                                <h3 className="text-lg font-black font-serif text-slate-900">Create New User</h3>
                                <button
                                    onClick={() => setShowCreateModal(false)}
                                    className="text-slate-400 hover:text-brand-indigo transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <form onSubmit={handleCreateUser} className="p-4 space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">First Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={createForm.firstName}
                                            onChange={(e) => setCreateForm({ ...createForm, firstName: e.target.value })}
                                            className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:ring-2 focus:ring-brand-indigo outline-none font-medium"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Last Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={createForm.lastName}
                                            onChange={(e) => setCreateForm({ ...createForm, lastName: e.target.value })}
                                            className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:ring-2 focus:ring-brand-indigo outline-none font-medium"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Email</label>
                                    <input
                                        type="email"
                                        required
                                        value={createForm.email}
                                        onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:ring-2 focus:ring-brand-indigo outline-none font-medium"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
                                    <input
                                        type="password"
                                        required
                                        minLength={8}
                                        value={createForm.password}
                                        onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:ring-2 focus:ring-brand-indigo outline-none font-medium"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Role</label>
                                    <CustomSelect
                                        name="role"
                                        value={createForm.role}
                                        onChange={(e) => setCreateForm({ ...createForm, role: e.target.value })}
                                        options={[
                                            { value: 'user', label: 'User' },
                                            { value: 'admin', label: 'Admin' }
                                        ]}
                                        placeholder="Select Role"
                                    />
                                </div>
                                <div className="pt-4 flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setShowCreateModal(false)}
                                        className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-bold transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={createLoading}
                                        className="flex-1 px-4 py-2 bg-brand-indigo hover:bg-brand-indigo/90 text-white font-bold rounded-lg flex justify-center items-center shadow-sm shadow-brand-indigo/20 transition-colors"
                                    >
                                        {createLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create User'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )
            }
        </div >
    );
};

export default UserManagement;
