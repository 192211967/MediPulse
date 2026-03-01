import React from 'react';
import { PieChart, Pie, ResponsiveContainer, Cell, Tooltip } from 'recharts';

export const StatsChart = ({ stats }) => {
    if (!stats) {
        return <div className="text-gray-500">Loading statistics...</div>;
    }

    const pieData = [
        { name: 'Taken', value: stats.taken || 0, fill: '#10b981' },
        { name: 'Missed', value: stats.missed || 0, fill: '#ef4444' },
        { name: 'Pending', value: stats.pending || 0, fill: '#f59e0b' },
    ];

    const COLORS = ['#10b981', '#ef4444', '#f59e0b'];

    const adherenceRate = stats.total > 0 ? ((stats.taken / stats.total) * 100).toFixed(1) : 0;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Reminder Status Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, value }) => `${name}: ${value}`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                        >
                            {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Medication Adherence</h3>
                <div className="flex items-center justify-center h-64">
                    <div className="text-center">
                        <div className="relative w-32 h-32">
                            <div className="absolute inset-0 rounded-full border-8 border-gray-200"></div>
                            <div
                                className="absolute inset-0 rounded-full border-8 border-green-500"
                                style={{
                                    background: `conic-gradient(#10b981 0deg ${adherenceRate * 3.6}deg, transparent ${adherenceRate * 3.6}deg)`,
                                }}
                            ></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-3xl font-bold text-gray-800">{adherenceRate}%</span>
                            </div>
                        </div>
                        <p className="mt-4 text-gray-600">Overall Adherence Rate</p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6 lg:col-span-2">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Statistics Summary</h3>
                <div className="grid grid-cols-4 gap-4">
                    <div className="text-center">
                        <p className="text-2xl font-bold text-gray-800">{stats.total || 0}</p>
                        <p className="text-gray-600">Total Reminders</p>
                    </div>
                    <div className="text-center">
                        <p className="text-2xl font-bold text-green-500">{stats.taken || 0}</p>
                        <p className="text-gray-600">Taken</p>
                    </div>
                    <div className="text-center">
                        <p className="text-2xl font-bold text-red-500">{stats.missed || 0}</p>
                        <p className="text-gray-600">Missed</p>
                    </div>
                    <div className="text-center">
                        <p className="text-2xl font-bold text-yellow-500">{stats.pending || 0}</p>
                        <p className="text-gray-600">Pending</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
