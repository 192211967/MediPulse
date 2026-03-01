import axiosInstance from '../utils/axiosInstance';

export const authService = {
    register: async (name, email, password, phone) => {
        try {
            const response = await axiosInstance.post('/auth/register', {
                name,
                email,
                password,
                phone,
            });
            return response.data;
        } catch (error) {
            throw error.response?.data?.error || 'Registration failed';
        }
    },

    login: async (email, password) => {
        try {
            const response = await axiosInstance.post('/auth/login', {
                email,
                password,
            });
            return response.data;
        } catch (error) {
            throw error.response?.data?.error || 'Login failed';
        }
    },

    validateToken: async () => {
        try {
            const response = await axiosInstance.get('/auth/validate');
            return response.data;
        } catch (error) {
            throw error.response?.data?.error || 'Token validation failed';
        }
    },
};
