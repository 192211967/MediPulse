import React, { useState, useEffect } from 'react';
import { reminderService } from '../services/reminderService';
import { StatsChart } from '../components/StatsChart';
import { LoadingSpinner } from '../components/ProtectedRoute';
import { toast } from 'react-toastify';

export const StatisticsPage = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const reminderStats = await reminderService.getReminderStats();
            setStats(reminderStats);
        } catch (error) {
            toast.error('Failed to fetch statistics');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">Your Statistics</h1>
                <p className="text-gray-600">Track your medication adherence and progress</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white rounded-lg shadow p-6 text-center">
                    <p className="text-gray-600 font-semibold">Total Reminders</p>
                    <p className="text-4xl font-bold text-blue-600 mt-2">{stats?.total || 0}</p>
                </div>
                <div className="bg-white rounded-lg shadow p-6 text-center">
                    <p className="text-gray-600 font-semibold">Medicines Taken</p>
                    <p className="text-4xl font-bold text-green-600 mt-2">{stats?.taken || 0}</p>
                </div>
                <div className="bg-white rounded-lg shadow p-6 text-center">
                    <p className="text-gray-600 font-semibold">Missed Reminders</p>
                    <p className="text-4xl font-bold text-red-600 mt-2">{stats?.missed || 0}</p>
                </div>
                <div className="bg-white rounded-lg shadow p-6 text-center">
                    <p className="text-gray-600 font-semibold">Adherence Rate</p>
                    <p className="text-4xl font-bold text-purple-600 mt-2">
                        {stats?.total > 0 ? ((stats.taken / stats.total) * 100).toFixed(1) : 0}%
                    </p>
                </div>
            </div>

            <StatsChart stats={stats} />
        </div>
    );
};
