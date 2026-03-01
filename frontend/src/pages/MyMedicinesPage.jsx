import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { medicineService } from '../services/medicineService';
import { MedicineCard } from '../components/MedicineCard';
import { LoadingSpinner } from '../components/ProtectedRoute';
import { toast } from 'react-toastify';

export const MyMedicinesPage = () => {
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchMedicines();
    }, []);

    const fetchMedicines = async () => {
        try {
            const data = await medicineService.getMyMedicines();
            setMedicines(data);
        } catch (error) {
            toast.error('Failed to fetch medicines');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (medicineId) => {
        if (window.confirm('Are you sure you want to delete this medicine?')) {
            try {
                await medicineService.deleteMedicine(medicineId);
                toast.success('Medicine deleted successfully');
                fetchMedicines();
            } catch (error) {
                toast.error('Failed to delete medicine');
            }
        }
    };

    const handleToggle = async (medicineId) => {
        try {
            await medicineService.toggleMedicineActive(medicineId);
            toast.success('Medicine status updated');
            fetchMedicines();
        } catch (error) {
            toast.error('Failed to update medicine');
        }
    };

    const handleEdit = (medicineId) => {
        navigate(`/edit-medicine/${medicineId}`);
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">My Medicines</h1>
                    <p className="text-gray-600">{medicines.length} medicine(s) in your list</p>
                </div>
                <button
                    onClick={() => navigate('/add-medicine')}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg"
                >
                    ➕ Add New
                </button>
            </div>

            {medicines.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-12 text-center">
                    <p className="text-gray-500 text-lg mb-4">You haven't added any medicines yet</p>
                    <button
                        onClick={() => navigate('/add-medicine')}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg"
                    >
                        ➕ Add Your First Medicine
                    </button>
                </div>
            ) : (
                <div>
                    {medicines.map((medicine) => (
                        <MedicineCard
                            key={medicine.id}
                            medicine={medicine}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            onToggle={handleToggle}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};
