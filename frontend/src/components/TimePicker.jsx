import React, { useEffect, useState } from 'react';

export const TimePicker = ({ onSelect, initialTimes = [] }) => {
    const [times, setTimes] = useState(initialTimes);
    const [hours, setHours] = useState('08');
    const [minutes, setMinutes] = useState('00');

    const addTime = () => {
        const time = `${hours}:${minutes}`;
        if (!times.includes(time)) {
            const newTimes = [...times, time].sort();
            setTimes(newTimes);
            onSelect(newTimes);
        }
    };

    const removeTime = (time) => {
        const newTimes = times.filter(t => t !== time);
        setTimes(newTimes);
        onSelect(newTimes);
    };

    useEffect(() => {
        setTimes(initialTimes || []);
    }, [initialTimes]);

    return (
        <div className="bg-gray-50 p-4 rounded-lg">
            <label className="block text-gray-700 font-semibold mb-2">Select Reminder Times</label>

            <div className="flex gap-2 mb-4">
                <input
                    type="number"
                    min="0"
                    max="23"
                    value={hours}
                    onChange={(e) => setHours(e.target.value.padStart(2, '0'))}
                    className="w-20 px-2 py-2 border rounded"
                    placeholder="HH"
                />
                <span className="text-2xl font-bold">:</span>
                <input
                    type="number"
                    min="0"
                    max="59"
                    value={minutes}
                    onChange={(e) => setMinutes(e.target.value.padStart(2, '0'))}
                    className="w-20 px-2 py-2 border rounded"
                    placeholder="MM"
                />
                <button
                    type="button"
                    onClick={addTime}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-semibold"
                >
                    Add Time
                </button>
            </div>

            <div className="flex flex-wrap gap-2">
                {times.map((time, index) => (
                    <div key={index} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full flex items-center gap-2">
                        <span className="font-semibold">{time}</span>
                        <button
                            type="button"
                            onClick={() => removeTime(time)}
                            className="text-red-600 hover:text-red-800 font-bold"
                        >
                            ✕
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
