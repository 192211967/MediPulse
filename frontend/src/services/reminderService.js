import axiosInstance from '../utils/axiosInstance';

export const reminderService = {
    getMyReminders: async () => {
        try {
            const response = await axiosInstance.get('/reminders/my');
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Failed to fetch reminders';
        }
    },

    getTodaysReminders: async () => {
        try {
            const response = await axiosInstance.get('/reminders/today');
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Failed to fetch today\'s reminders';
        }
    },

    getPendingReminders: async () => {
        try {
            const response = await axiosInstance.get('/reminders/pending');
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Failed to fetch pending reminders';
        }
    },

    markReminderAsTaken: async (id) => {
        try {
            const response = await axiosInstance.put(`/reminders/${id}/taken`);
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Failed to mark reminder as taken';
        }
    },

    markReminderAsMissed: async (id) => {
        try {
            const response = await axiosInstance.put(`/reminders/${id}/missed`);
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Failed to mark reminder as missed';
        }
    },

    getReminderHistory: async () => {
        try {
            const response = await axiosInstance.get('/reminders/history');
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Failed to fetch reminder history';
        }
    },

    getReminderStats: async () => {
        try {
            const response = await axiosInstance.get('/reminders/stats');
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Failed to fetch reminder stats';
        }
    },

    getLogsStats: async () => {
        try {
            const response = await axiosInstance.get('/logs/stats');
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Failed to fetch logs stats';
        }
    },

    getMyLogs: async () => {
        try {
            const response = await axiosInstance.get('/logs/my');
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Failed to fetch logs';
        }
    },
};
