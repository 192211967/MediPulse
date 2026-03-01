import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { reminderService } from '../services/reminderService';
import { ReminderCard } from '../components/ReminderCard';
import { LoadingSpinner } from '../components/ProtectedRoute';

export const DashboardPage = () => {
    const [reminders, setReminders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchReminders();
        fetchStats();
    }, []);

    const fetchReminders = async () => {
        try {
            const data = await reminderService.getTodaysReminders();
            setReminders(data);
        } catch (error) {
            toast.error('Failed to fetch reminders');
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const data = await reminderService.getReminderStats();
            setStats(data);
        } catch (error) {
            console.error('Failed to fetch stats:', error);
        }
    };

    const handleTaken = async (reminderId) => {
        try {
            await reminderService.markReminderAsTaken(reminderId);
            toast.success('Medicine marked as taken');
            fetchReminders();
            fetchStats();
        } catch (error) {
            toast.error('Failed to update reminder');
        }
    };

    const handleMissed = async (reminderId) => {
        try {
            await reminderService.markReminderAsMissed(reminderId);
            toast.info('Reminder marked as missed');
            fetchReminders();
            fetchStats();
        } catch (error) {
            toast.error('Failed to update reminder');
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <section className="glass-card rounded-2xl p-8 mb-8">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-300/80 mb-3">Control Center</p>
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-100 leading-tight">
                    Stay ahead of every dose with <span className="text-gradient">MediPulse</span>
                </h1>
                <p className="text-slate-300 mt-3 max-w-3xl">
                    Real-time reminders, clear daily status, and one-tap tracking designed for consistent medication habits.
                </p>
            </section>

            {stats && (
                <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                    <div className="glass-card rounded-2xl p-6">
                        <p className="text-xs uppercase tracking-[0.12em] text-slate-300/80">Total</p>
                        <p className="text-4xl font-extrabold text-slate-100 mt-2">{stats.total || 0}</p>
                    </div>
                    <div className="glass-card rounded-2xl p-6">
                        <p className="text-xs uppercase tracking-[0.12em] text-slate-300/80">Taken</p>
                        <p className="text-4xl font-extrabold text-emerald-600 mt-2">{stats.taken || 0}</p>
                    </div>
                    <div className="glass-card rounded-2xl p-6">
                        <p className="text-xs uppercase tracking-[0.12em] text-slate-300/80">Missed</p>
                        <p className="text-4xl font-extrabold text-rose-500 mt-2">{stats.missed || 0}</p>
                    </div>
                    <div className="glass-card rounded-2xl p-6">
                        <p className="text-xs uppercase tracking-[0.12em] text-slate-300/80">Pending</p>
                        <p className="text-4xl font-extrabold text-amber-500 mt-2">{stats.pending || 0}</p>
                    </div>
                </section>
            )}

            <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <button
                    onClick={() => navigate('/add-medicine')}
                    className="btn-primary py-4 rounded-xl font-bold"
                >
                    Add Medicine
                </button>
                <button
                    onClick={() => navigate('/medicines')}
                    className="btn-soft py-4 rounded-xl font-bold"
                >
                    Manage Medicines
                </button>
                <button
                    onClick={() => navigate('/statistics')}
                    className="btn-soft py-4 rounded-xl font-bold"
                >
                    View Analytics
                </button>
            </section>

            <section className="glass-card rounded-2xl p-6">
                <h2 className="text-2xl font-bold text-slate-100 mb-4">Today&apos;s Reminders</h2>

                {reminders.length === 0 ? (
                    <div className="rounded-xl border border-slate-700 bg-slate-900/30 p-10 text-center text-slate-300">
                        No reminders for today.
                    </div>
                ) : (
                    <div>
                        {reminders.slice(0, 3).map((reminder) => (
                            <ReminderCard
                                key={reminder.id}
                                reminder={reminder}
                                onTaken={handleTaken}
                                onMissed={handleMissed}
                            />
                        ))}
                        {reminders.length > 3 && (
                            <button
                                onClick={() => navigate('/reminders')}
                                className="w-full mt-4 py-3 rounded-lg border border-slate-600 bg-slate-800/50 text-sky-300 font-semibold hover:bg-slate-800/70"
                            >
                                View all {reminders.length} reminders
                            </button>
                        )}
                    </div>
                )}
            </section>
        </div>
    );
};
