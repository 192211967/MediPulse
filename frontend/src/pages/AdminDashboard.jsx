import React, { useState, useEffect } from 'react';
import { LoadingSpinner } from '../components/ProtectedRoute';
import axiosInstance from '../utils/axiosInstance';
import { toast } from 'react-toastify';

export const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [view, setView] = useState('dashboard');

    useEffect(() => {
        fetchDashboardStats();
    }, []);

    useEffect(() => {
        if (view === 'users') {
            fetchUsers();
        }
    }, [view]);

    const fetchDashboardStats = async () => {
        try {
            const response = await axiosInstance.get('/admin/dashboard');
            setStats(response.data);
        } catch (error) {
            toast.error('Failed to fetch admin stats');
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await axiosInstance.get('/admin/users');
            setUsers(response.data);
        } catch (error) {
            toast.error('Failed to fetch users');
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
                <p className="text-gray-600">System overview and management</p>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-4 mb-8">
                <button
                    onClick={() => setView('dashboard')}
                    className={`px-6 py-2 rounded-lg font-semibold transition ${
                        view === 'dashboard'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                    }`}
                >
                    Dashboard
                </button>
                <button
                    onClick={() => setView('users')}
                    className={`px-6 py-2 rounded-lg font-semibold transition ${
                        view === 'users'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                    }`}
                >
                    Users
                </button>
            </div>

            {view === 'dashboard' && stats && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-lg shadow p-8 text-center">
                        <p className="text-gray-600 font-semibold text-lg">Total Users</p>
                        <p className="text-5xl font-bold text-blue-600 mt-4">{stats.totalUsers || 0}</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-8 text-center">
                        <p className="text-gray-600 font-semibold text-lg">Total Medicines</p>
                        <p className="text-5xl font-bold text-green-600 mt-4">{stats.totalMedicines || 0}</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-8 text-center">
                        <p className="text-gray-600 font-semibold text-lg">Total Reminders</p>
                        <p className="text-5xl font-bold text-purple-600 mt-4">{stats.totalReminders || 0}</p>
                    </div>
                </div>
            )}

            {view === 'users' && (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-100 border-b">
                            <tr>
                                <th className="px-6 py-3 text-left font-semibold">Name</th>
                                <th className="px-6 py-3 text-left font-semibold">Email</th>
                                <th className="px-6 py-3 text-left font-semibold">Phone</th>
                                <th className="px-6 py-3 text-left font-semibold">Role</th>
                                <th className="px-6 py-3 text-left font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id} className="border-b hover:bg-gray-50">
                                    <td className="px-6 py-4">{user.name}</td>
                                    <td className="px-6 py-4">{user.email}</td>
                                    <td className="px-6 py-4">{user.phone || '-'}</td>
                                    <td className="px-6 py-4">
                                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-sm ${
                                                user.active
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-red-100 text-red-800'
                                            }`}
                                        >
                                            {user.active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {users.length === 0 && (
                        <div className="p-12 text-center">
                            <p className="text-gray-500">No users found</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
