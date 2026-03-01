package com.example.medicinereminder.repository;

import com.example.medicinereminder.model.MedicineLog;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MedicineLogRepository extends MongoRepository<MedicineLog, String> {
    List<MedicineLog> findByUserId(String userId);
    List<MedicineLog> findByUserIdAndStatus(String userId, String status);
    List<MedicineLog> findByMedicineId(String medicineId);
}
