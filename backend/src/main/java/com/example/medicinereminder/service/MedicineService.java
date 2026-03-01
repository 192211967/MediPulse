package com.example.medicinereminder.service;

import com.example.medicinereminder.dto.MedicineRequest;
import com.example.medicinereminder.exception.ResourceNotFoundException;
import com.example.medicinereminder.model.Medicine;
import com.example.medicinereminder.repository.MedicineRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;

@Service
@Slf4j
public class MedicineService {

    @Autowired
    private MedicineRepository medicineRepository;

    public Medicine addMedicine(String userId, MedicineRequest request) {
        Medicine medicine = new Medicine();
        medicine.setUserId(userId);
        medicine.setName(request.getName());
        medicine.setDosage(request.getDosage());
        medicine.setFrequency(request.getFrequency());
        medicine.setReminderTimes(request.getReminderTimes());
        medicine.setStartDate(request.getStartDate());
        medicine.setEndDate(request.getEndDate());
        medicine.setNotes(request.getNotes());
        medicine.setActive(request.isActive());
        medicine.setCreatedAt(new Date());
        medicine.setUpdatedAt(new Date());

        Medicine savedMedicine = medicineRepository.save(medicine);
        log.info("Medicine added: " + savedMedicine.getId() + " for user: " + userId);
        return savedMedicine;
    }

    public List<Medicine> getUserMedicines(String userId) {
        List<Medicine> medicines = medicineRepository.findByUserId(userId);
        log.info("Retrieved " + medicines.size() + " medicines for user: " + userId);
        return medicines;
    }

    public List<Medicine> getUserActiveMedicines(String userId) {
        List<Medicine> medicines = medicineRepository.findByUserIdAndActive(userId, true);
        log.info("Retrieved " + medicines.size() + " active medicines for user: " + userId);
        return medicines;
    }

    public Medicine getMedicineById(String medicineId) {
        return medicineRepository.findById(medicineId)
                .orElseThrow(() -> new ResourceNotFoundException("Medicine not found with id: " + medicineId));
    }

    public Medicine updateMedicine(String medicineId, MedicineRequest request) {
        Medicine medicine = getMedicineById(medicineId);

        medicine.setName(request.getName());
        medicine.setDosage(request.getDosage());
        medicine.setFrequency(request.getFrequency());
        medicine.setReminderTimes(request.getReminderTimes());
        medicine.setStartDate(request.getStartDate());
        medicine.setEndDate(request.getEndDate());
        medicine.setNotes(request.getNotes());
        medicine.setActive(request.isActive());
        medicine.setUpdatedAt(new Date());

        Medicine updatedMedicine = medicineRepository.save(medicine);
        log.info("Medicine updated: " + medicineId);
        return updatedMedicine;
    }

    public void deleteMedicine(String medicineId) {
        Medicine medicine = getMedicineById(medicineId);
        medicineRepository.delete(medicine);
        log.info("Medicine deleted: " + medicineId);
    }

    public Medicine toggleMedicineActive(String medicineId) {
        Medicine medicine = getMedicineById(medicineId);
        medicine.setActive(!medicine.isActive());
        medicine.setUpdatedAt(new Date());

        Medicine updatedMedicine = medicineRepository.save(medicine);
        log.info("Medicine active status toggled: " + medicineId + " to: " + updatedMedicine.isActive());
        return updatedMedicine;
    }
}
