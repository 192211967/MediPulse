import React, { useCallback, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AlarmPopup } from './components/AlarmPopup';
import { CursorEffect } from './components/CursorEffect';
import { useWebSocket } from './hooks/useWebSocket';
import { reminderService } from './services/reminderService';

// Pages
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { AddMedicinePage } from './pages/AddMedicinePage';
import { EditMedicinePage } from './pages/EditMedicinePage';
import { MyMedicinesPage } from './pages/MyMedicinesPage';
import { ReminderHistoryPage } from './pages/ReminderHistoryPage';
import { StatisticsPage } from './pages/StatisticsPage';
import { AdminDashboard } from './pages/AdminDashboard';

import './index.css';

const AppContent = () => {
    const { isAuthenticated } = useAuth();
    const [activeReminder, setActiveReminder] = useState(null);

    const handleReminderReceived = useCallback((reminder) => {
        setActiveReminder(reminder);
    }, []);

    const handleTaken = useCallback(async (reminderId) => {
        try {
            await reminderService.markReminderAsTaken(reminderId);
        } catch (error) {
            console.error('Failed to mark reminder as taken:', error);
        }
    }, []);

    const handleMissed = useCallback(async (reminderId) => {
        try {
            await reminderService.markReminderAsMissed(reminderId);
        } catch (error) {
            console.error('Failed to mark reminder as missed:', error);
        }
    }, []);

    useWebSocket(isAuthenticated ? handleReminderReceived : null);

    return (
        <div className="app-shell min-h-screen flex flex-col">
            <CursorEffect />
            {isAuthenticated && <Navbar />}

            <main className="flex-grow">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />

                    {/* Protected Routes */}
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <DashboardPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/add-medicine"
                        element={
                            <ProtectedRoute>
                                <AddMedicinePage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/medicines"
                        element={
                            <ProtectedRoute>
                                <MyMedicinesPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/edit-medicine/:id"
                        element={
                            <ProtectedRoute>
                                <EditMedicinePage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/reminders"
                        element={
                            <ProtectedRoute>
                                <ReminderHistoryPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/statistics"
                        element={
                            <ProtectedRoute>
                                <StatisticsPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />

                    {/* Default Route */}
                    <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
                    <Route path="*" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
                </Routes>
            </main>

            {isAuthenticated && <Footer />}

            {isAuthenticated && activeReminder && (
                <AlarmPopup
                    reminder={activeReminder}
                    onTaken={handleTaken}
                    onMissed={handleMissed}
                    onClose={() => setActiveReminder(null)}
                />
            )}

            <ToastContainer
                position="bottom-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
        </div>
    );
};

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
