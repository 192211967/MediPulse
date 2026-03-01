import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TimePicker } from '../components/TimePicker';
import { LoadingSpinner } from '../components/ProtectedRoute';
import { medicineService } from '../services/medicineService';
import { toast } from 'react-toastify';

export const EditMedicinePage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        dosage: '',
        frequency: 'ONCE',
        reminderTimes: [],
        startDate: '',
        endDate: '',
        notes: '',
        active: true,
    });

    useEffect(() => {
        const loadMedicine = async () => {
            try {
                const medicine = await medicineService.getMedicineById(id);
                setFormData({
                    name: medicine.name || '',
                    dosage: medicine.dosage || '',
                    frequency: medicine.frequency || 'ONCE',
                    reminderTimes: medicine.reminderTimes || [],
                    startDate: medicine.startDate || '',
                    endDate: medicine.endDate || '',
                    notes: medicine.notes || '',
                    active: medicine.active !== false,
                });
            } catch (error) {
                toast.error('Failed to load medicine details');
                navigate('/medicines');
            } finally {
                setLoading(false);
            }
        };

        loadMedicine();
    }, [id, navigate]);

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

        setSaving(true);
        try {
            const payload = {
                ...formData,
                startDate: normalizeDate(formData.startDate),
                endDate: normalizeDate(formData.endDate),
            };
            await medicineService.updateMedicine(id, payload);
            toast.success('Medicine updated successfully');
            navigate('/medicines');
        } catch (error) {
            const message =
                typeof error === 'string'
                    ? error
                    : error?.error || error?.message || JSON.stringify(error);
            toast.error('Failed to update medicine: ' + message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">Edit Medicine</h1>
                <p className="text-gray-600">Update your medication details and reminders</p>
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
                    <TimePicker onSelect={handleReminderTimesChange} initialTimes={formData.reminderTimes} />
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
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Notes</label>
                    <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                        rows="4"
                    />
                </div>

                <div className="flex gap-4">
                    <button
                        type="submit"
                        disabled={saving}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition disabled:opacity-50"
                    >
                        {saving ? 'Saving...' : 'Save Changes'}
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
