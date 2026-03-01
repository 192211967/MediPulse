package com.example.medicinereminder.repository;

import com.example.medicinereminder.model.Reminder;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ReminderRepository extends MongoRepository<Reminder, String> {
    List<Reminder> findByUserId(String userId);
    List<Reminder> findByUserIdAndScheduledDate(String userId, String scheduledDate);
    List<Reminder> findByScheduledDateAndStatus(String scheduledDate, String status);
    List<Reminder> findByUserIdAndStatus(String userId, String status);
    boolean existsByUserIdAndMedicineIdAndScheduledDateAndScheduledTime(
            String userId,
            String medicineId,
            String scheduledDate,
            String scheduledTime
    );
}
