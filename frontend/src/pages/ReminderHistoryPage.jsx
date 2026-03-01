import React, { useState, useEffect } from 'react';
import { reminderService } from '../services/reminderService';
import { ReminderCard } from '../components/ReminderCard';
import { LoadingSpinner } from '../components/ProtectedRoute';
import { toast } from 'react-toastify';

export const ReminderHistoryPage = () => {
    const [reminders, setReminders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('ALL');

    useEffect(() => {
        fetchReminders();
    }, []);

    const fetchReminders = async () => {
        try {
            const data = await reminderService.getReminderHistory();
            setReminders(data);
        } catch (error) {
            toast.error('Failed to fetch reminder history');
        } finally {
            setLoading(false);
        }
    };

    const handleTaken = async (reminderId) => {
        try {
            await reminderService.markReminderAsTaken(reminderId);
            toast.success('✓ Reminder marked as taken');
            fetchReminders();
        } catch (error) {
            toast.error('Failed to update reminder');
        }
    };

    const handleMissed = async (reminderId) => {
        try {
            await reminderService.markReminderAsMissed(reminderId);
            toast.info('✗ Reminder marked as missed');
            fetchReminders();
        } catch (error) {
            toast.error('Failed to update reminder');
        }
    };

    const filteredReminders = reminders.filter((reminder) => {
        if (filter === 'ALL') return true;
        return reminder.status === filter;
    });

    if (loading) return <LoadingSpinner />;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">Reminder History</h1>
                <p className="text-gray-600">View and manage all your reminders</p>
            </div>

            {/* Filters */}
            <div className="flex gap-2 mb-6">
                {['ALL', 'PENDING', 'SENT', 'TAKEN', 'MISSED'].map((status) => (
                    <button
                        key={status}
                        onClick={() => setFilter(status)}
                        className={`px-4 py-2 rounded-lg font-semibold transition ${
                            filter === status
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                        }`}
                    >
                        {status}
                    </button>
                ))}
            </div>

            {filteredReminders.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-12 text-center">
                    <p className="text-gray-500 text-lg">No reminders found with filter: {filter}</p>
                </div>
            ) : (
                <div>
                    <p className="text-gray-600 mb-4">Showing {filteredReminders.length} reminder(s)</p>
                    {filteredReminders.slice(0, 10).map((reminder) => (
                        <ReminderCard
                            key={reminder.id}
                            reminder={reminder}
                            onTaken={handleTaken}
                            onMissed={handleMissed}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};
