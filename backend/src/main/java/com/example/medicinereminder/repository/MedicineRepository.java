package com.example.medicinereminder.repository;

import com.example.medicinereminder.model.Medicine;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MedicineRepository extends MongoRepository<Medicine, String> {
    List<Medicine> findByUserId(String userId);
    List<Medicine> findByUserIdAndActive(String userId, boolean active);
}
