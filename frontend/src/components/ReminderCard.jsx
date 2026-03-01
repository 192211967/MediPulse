import React from 'react';

export const ReminderCard = ({ reminder, onTaken, onMissed }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'TAKEN':
                return 'bg-green-100 text-green-800';
            case 'MISSED':
                return 'bg-red-100 text-red-800';
            case 'PENDING':
                return 'bg-yellow-100 text-yellow-800';
            case 'SENT':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-white border border-gray-200 rounded-lg shadow p-6 mb-4">
            <div className="flex justify-between items-start mb-3">
                <div>
                    <h3 className="text-lg font-bold text-gray-800">{reminder.medicineName}</h3>
                    <p className="text-gray-600">Dosage: {reminder.dosage}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(reminder.status)}`}>
                    {reminder.status}
                </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                    <p className="text-gray-600 text-sm">Scheduled Time</p>
                    <p className="font-semibold text-gray-800">{reminder.scheduledTime}</p>
                </div>
                <div>
                    <p className="text-gray-600 text-sm">Date</p>
                    <p className="font-semibold text-gray-800">{reminder.scheduledDate}</p>
                </div>
            </div>

            {reminder.status === 'PENDING' || reminder.status === 'SENT' ? (
                <div className="flex space-x-2">
                    <button
                        onClick={() => onTaken(reminder.id)}
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded font-semibold"
                    >
                        ✓ Taken
                    </button>
                    <button
                        onClick={() => onMissed(reminder.id)}
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded font-semibold"
                    >
                        ✗ Missed
                    </button>
                </div>
            ) : (
                <div className="text-gray-600 text-sm">
                    {reminder.status === 'TAKEN' && '✓ You took this medicine'}
                    {reminder.status === 'MISSED' && '✗ You missed this reminder'}
                </div>
            )}
        </div>
    );
};
