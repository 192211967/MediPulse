package com.example.medicinereminder.controller;

import com.example.medicinereminder.model.Medicine;
import com.example.medicinereminder.model.Reminder;
import com.example.medicinereminder.model.User;
import com.example.medicinereminder.repository.MedicineRepository;
import com.example.medicinereminder.repository.ReminderRepository;
import com.example.medicinereminder.repository.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin")
@Slf4j
@CrossOrigin(origins = "*", maxAge = 3600)
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MedicineRepository medicineRepository;

    @Autowired
    private ReminderRepository reminderRepository;

    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        try {
            log.info("Fetching all users");
            List<User> users = userRepository.findAll();
            return ResponseEntity.ok(users);
        } catch (Exception e) {
            log.error("Error fetching users: " + e.getMessage());
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/medicines")
    public ResponseEntity<?> getAllMedicines() {
        try {
            log.info("Fetching all medicines");
            List<Medicine> medicines = medicineRepository.findAll();
            return ResponseEntity.ok(medicines);
        } catch (Exception e) {
            log.error("Error fetching medicines: " + e.getMessage());
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/reminders")
    public ResponseEntity<?> getAllReminders() {
        try {
            log.info("Fetching all reminders");
            List<Reminder> reminders = reminderRepository.findAll();
            return ResponseEntity.ok(reminders);
        } catch (Exception e) {
            log.error("Error fetching reminders: " + e.getMessage());
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboardStats() {
        try {
            log.info("Fetching dashboard stats");
            Map<String, Object> stats = new HashMap<>();
            stats.put("totalUsers", userRepository.count());
            stats.put("totalMedicines", medicineRepository.count());
            stats.put("totalReminders", reminderRepository.count());

            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            log.error("Error fetching dashboard stats: " + e.getMessage());
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
}
