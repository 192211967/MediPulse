import React from 'react';

export const MedicineCard = ({ medicine, onEdit, onDelete, onToggle }) => {
    return (
        <div className="bg-white border border-gray-200 rounded-lg shadow p-6 mb-4">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-bold text-gray-800">{medicine.name}</h3>
                    <p className="text-gray-600 mt-1">Dosage: {medicine.dosage}</p>
                    <p className="text-gray-600">Frequency: {medicine.frequency}</p>
                </div>
                <div className="flex space-x-2">
                    <button
                        onClick={() => onToggle(medicine.id)}
                        className={`px-3 py-1 rounded text-white text-sm ${
                            medicine.active
                                ? 'bg-green-500 hover:bg-green-600'
                                : 'bg-gray-500 hover:bg-gray-600'
                        }`}
                    >
                        {medicine.active ? 'Active' : 'Inactive'}
                    </button>
                    <button
                        onClick={() => onEdit(medicine.id)}
                        className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => onDelete(medicine.id)}
                        className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm"
                    >
                        Delete
                    </button>
                </div>
            </div>

            <div className="border-t pt-4">
                <p className="text-gray-700 font-semibold mb-2">Reminder Times:</p>
                <div className="flex flex-wrap gap-2">
                    {medicine.reminderTimes?.map((time, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm">
                            {time}
                        </span>
                    ))}
                </div>
            </div>

            {medicine.notes && (
                <div className="border-t mt-4 pt-4">
                    <p className="text-gray-700"><strong>Notes:</strong> {medicine.notes}</p>
                </div>
            )}

            <div className="border-t mt-4 pt-4 text-sm text-gray-500">
                <p>Start Date: {medicine.startDate}</p>
                {medicine.endDate && <p>End Date: {medicine.endDate}</p>}
            </div>
        </div>
    );
};
