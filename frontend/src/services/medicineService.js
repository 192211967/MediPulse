import axiosInstance from '../utils/axiosInstance';

export const medicineService = {
    addMedicine: async (medicineData) => {
        try {
            const response = await axiosInstance.post('/medicines/add', medicineData);
            return response.data;
        } catch (error) {
            if (!error.response) {
                throw new Error('Backend API is not reachable. Verify backend URL and deployment status.');
            }
            const serverMessage =
                typeof error.response?.data === 'string'
                    ? error.response.data
                    : error.response?.data?.error || error.response?.data?.message;
            throw new Error(serverMessage || `Failed to add medicine (HTTP ${error.response.status})`);
        }
    },

    getMyMedicines: async () => {
        try {
            const response = await axiosInstance.get('/medicines/my');
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Failed to fetch medicines';
        }
    },

    getMedicineById: async (id) => {
        try {
            const response = await axiosInstance.get(`/medicines/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Failed to fetch medicine';
        }
    },

    updateMedicine: async (id, medicineData) => {
        try {
            const response = await axiosInstance.put(`/medicines/${id}`, medicineData);
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Failed to update medicine';
        }
    },

    deleteMedicine: async (id) => {
        try {
            const response = await axiosInstance.delete(`/medicines/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Failed to delete medicine';
        }
    },

    toggleMedicineActive: async (id) => {
        try {
            const response = await axiosInstance.put(`/medicines/${id}/toggle`);
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Failed to toggle medicine';
        }
    },
};
