import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { medicineService } from '../services/medicineService';
import { TimePicker } from '../components/TimePicker';
import { toast } from 'react-toastify';

export const AddMedicinePage = () => {
    const [formData, setFormData] = useState({
        name: '',
        dosage: '',
        frequency: 'ONCE',
        reminderTimes: [],
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
        notes: '',
    });

    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleReminderTimesChange = (times) => {
        setFormData((prev) => ({
            ...prev,
            reminderTimes: times,
        }));
    };

    const normalizeDate = (value) => {
        if (!value) return '';
        if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
        const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(value);
        if (match) {
            const [, dd, mm, yyyy] = match;
            return `${yyyy}-${mm}-${dd}`;
        }
        return value;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.dosage) {
            toast.error('Please fill in all required fields');
            return;
        }

        if (formData.reminderTimes.length === 0) {
            toast.error('Please add at least one reminder time');
            return;
        }

        setLoading(true);

        try {
            const payload = {
                ...formData,
                startDate: normalizeDate(formData.startDate),
                endDate: normalizeDate(formData.endDate),
                active: true,
            };
            await medicineService.addMedicine(payload);
            toast.success('Medicine added successfully');
            navigate('/medicines');
        } catch (error) {
            const message =
                typeof error === 'string'
                    ? error
                    : error?.error || error?.message || JSON.stringify(error);
            toast.error('Failed to add medicine: ' + message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">Add New Medicine</h1>
                <p className="text-gray-600">Set up reminders for your medication</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-8 space-y-6">
                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Medicine Name *</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                        placeholder="e.g., Aspirin"
                        required
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Dosage *</label>
                    <input
                        type="text"
                        name="dosage"
                        value={formData.dosage}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                        placeholder="e.g., 500mg or 2 tablets"
                        required
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Frequency</label>
                    <select
                        name="frequency"
                        value={formData.frequency}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    >
                        <option value="ONCE">Once a day</option>
                        <option value="TWICE">Twice a day</option>
                        <option value="THRICE">Three times a day</option>
                        <option value="CUSTOM">Custom</option>
                    </select>
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Reminder Times *</label>
                    <TimePicker onSelect={handleReminderTimesChange} />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Start Date *</label>
                    <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                        required
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-2">End Date (Optional)</label>
                    <input
                        type="date"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                    <p className="text-sm text-gray-600 mt-1">Leave blank for ongoing medication</p>
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Notes</label>
                    <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                        placeholder="e.g., Take with food, avoid dairy products"
                        rows="4"
                    />
                </div>

                <div className="flex gap-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition disabled:opacity-50"
                    >
                        {loading ? 'Adding...' : 'Add Medicine'}
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('/medicines')}
                        className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 rounded-lg transition"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};
