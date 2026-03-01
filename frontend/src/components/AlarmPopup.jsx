import React, { useEffect } from 'react';
import { toast } from 'react-toastify';
import { playAlarmSound, stopAlarmSound } from '../utils/alarmSound';

export const AlarmPopup = ({ reminder, onTaken, onMissed, onClose }) => {
    useEffect(() => {
        playAlarmSound();

        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('MediPulse Reminder', {
                body: `Time to take ${reminder.medicineName} - ${reminder.dosage}`,
                tag: 'medicine-reminder',
                requireInteraction: true,
            });
        }

        if ('Notification' in window && Notification.permission !== 'denied') {
            Notification.requestPermission();
        }

        toast.warning(`Time to take ${reminder.medicineName}!`, {
            position: 'top-center',
            autoClose: false,
            closeButton: false,
        });

        return () => {
            stopAlarmSound();
        };
    }, [reminder]);

    const handleTaken = () => {
        stopAlarmSound();
        onTaken(reminder.id);
        onClose();
        toast.success(`Marked ${reminder.medicineName} as taken`);
    };

    const handleMissed = () => {
        stopAlarmSound();
        onMissed(reminder.id);
        onClose();
        toast.info(`Marked ${reminder.medicineName} as missed`);
    };

    const handleDismiss = () => {
        stopAlarmSound();
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full mx-4">
                <div className="text-center mb-6">
                    <div className="text-6xl mb-4">Medicine</div>
                    <h2 className="text-2xl font-bold text-gray-800">MediPulse Reminder</h2>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                    <p className="text-gray-800 font-semibold text-lg mb-2">{reminder.medicineName}</p>
                    <p className="text-gray-600 mb-1">Dosage: {reminder.dosage}</p>
                    <p className="text-gray-600">Scheduled Time: {reminder.scheduledTime}</p>
                </div>

                <div className="flex space-x-4">
                    <button
                        onClick={handleTaken}
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition duration-200"
                    >
                        I Took It
                    </button>
                    <button
                        onClick={handleMissed}
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg transition duration-200"
                    >
                        I Missed It
                    </button>
                </div>

                <button
                    onClick={handleDismiss}
                    className="w-full mt-4 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 rounded-lg transition duration-200"
                >
                    Dismiss
                </button>
            </div>
        </div>
    );
};
