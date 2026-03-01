import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    const parseJwtPayload = (jwtToken) => {
        try {
            const payload = jwtToken?.split('.')[1];
            if (!payload) return null;
            return JSON.parse(window.atob(payload));
        } catch (error) {
            return null;
        }
    };

    const normalizeUser = (userData, userToken) => {
        const payload = parseJwtPayload(userToken);
        const email = userData?.email || payload?.email || '';
        const name = userData?.name || (email ? email.split('@')[0] : 'User');

        return {
            userId: userData?.userId || '',
            name,
            email,
            role: userData?.role || 'USER',
        };
    };

    useEffect(() => {
        // Check if user is already logged in
        const savedToken = localStorage.getItem('token');
        const savedUser = localStorage.getItem('user');

        if (savedToken && savedUser) {
            try {
                const parsedUser = JSON.parse(savedUser);
                const normalizedUser = normalizeUser(parsedUser, savedToken);
                setUser(normalizedUser);
                setToken(savedToken);
            } catch (error) {
                console.error('Error parsing saved user:', error);
                localStorage.removeItem('token');
                localStorage.removeItem('user');
            }
        }
        setLoading(false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const login = (userData, userToken) => {
        const normalizedUser = normalizeUser(userData, userToken);
        setUser(normalizedUser);
        setToken(userToken);
        localStorage.setItem('token', userToken);
        localStorage.setItem('user', JSON.stringify(normalizedUser));
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };

    const value = {
        user,
        token,
        loading,
        login,
        logout,
        isAuthenticated: !!token,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
