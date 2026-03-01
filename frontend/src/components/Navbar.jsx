import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const displayName = user?.name || user?.email?.split('@')[0] || 'User';
    const displayEmail = user?.email || 'No email';
    const displayRole = user?.role || 'USER';
    const avatarInitial = displayName.charAt(0).toUpperCase();

    return (
        <nav className="sticky top-0 z-40 border-b border-slate-700/50 bg-slate-900/55 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center gap-3">
                <Link to="/dashboard" className="text-2xl font-extrabold tracking-tight text-gradient">
                    MediPulse
                </Link>

                {isAuthenticated ? (
                    <div className="flex items-center gap-3 md:gap-5">
                        <Link to="/dashboard" className="text-slate-200 hover:text-white">Dashboard</Link>
                        <Link to="/medicines" className="text-slate-200 hover:text-white">Medicines</Link>
                        <Link to="/reminders" className="text-slate-200 hover:text-white">History</Link>
                        <Link to="/statistics" className="text-slate-200 hover:text-white">Analytics</Link>

                        <div className="hidden md:flex items-center gap-3 border border-slate-700 rounded-xl bg-slate-900/70 px-3 py-2">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-500 to-sky-600 text-white font-bold flex items-center justify-center">
                                {avatarInitial}
                            </div>
                            <div className="leading-tight">
                                <p className="text-sm font-semibold text-slate-100">{displayName}</p>
                                <p className="text-xs text-slate-400">{displayEmail}</p>
                                <p className="text-[10px] text-slate-500">{displayRole}</p>
                            </div>
                        </div>

                        <button onClick={handleLogout} className="btn-soft px-4 py-2 rounded-lg font-semibold">
                            Logout
                        </button>
                    </div>
                ) : (
                    <div className="flex items-center gap-3">
                        <Link to="/login" className="text-slate-200 hover:text-white">Login</Link>
                        <Link to="/register" className="btn-primary px-4 py-2 rounded-lg font-semibold">
                            Register
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
};
