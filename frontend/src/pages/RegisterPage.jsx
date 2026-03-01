import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { toast } from 'react-toastify';

export const RegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        setLoading(true);

        try {
            const response = await authService.register(name, email, password, phone);
            const userData = {
                userId: response.userId,
                name: response.name,
                email: response.email,
                role: response.role,
            };
            login(userData, response.token);
            toast.success('Registration successful');
            navigate('/dashboard');
        } catch (error) {
            toast.error(error.toString());
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-10">
            <div className="glass-card rounded-2xl p-8 w-full max-w-md">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gradient">MediPulse</h2>
                    <p className="text-slate-300 mt-2">Create your account</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-slate-200 font-semibold mb-2">Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-2 border border-slate-600 bg-slate-900/45 text-slate-100 rounded-lg focus:outline-none focus:border-cyan-400"
                            placeholder="John Doe"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-slate-200 font-semibold mb-2">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 border border-slate-600 bg-slate-900/45 text-slate-100 rounded-lg focus:outline-none focus:border-cyan-400"
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-slate-200 font-semibold mb-2">Phone Number</label>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full px-4 py-2 border border-slate-600 bg-slate-900/45 text-slate-100 rounded-lg focus:outline-none focus:border-cyan-400"
                            placeholder="+1 555 123 4567"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-200 font-semibold mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 border border-slate-600 bg-slate-900/45 text-slate-100 rounded-lg focus:outline-none focus:border-cyan-400"
                            placeholder="password"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-slate-200 font-semibold mb-2">Confirm Password</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full px-4 py-2 border border-slate-600 bg-slate-900/45 text-slate-100 rounded-lg focus:outline-none focus:border-cyan-400"
                            placeholder="confirm password"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary font-bold py-2 px-4 rounded-lg transition disabled:opacity-50"
                    >
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-slate-300">
                        Already have an account?{' '}
                        <a href="/login" className="text-cyan-300 font-semibold hover:underline">
                            Login here
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
};
