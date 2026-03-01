package com.example.medicinereminder.controller;

import com.example.medicinereminder.dto.ReminderResponse;
import com.example.medicinereminder.model.Reminder;
import com.example.medicinereminder.service.ReminderService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/reminders")
@Slf4j
@CrossOrigin(origins = "*", maxAge = 3600)
public class ReminderController {

    @Autowired
    private ReminderService reminderService;

    @GetMapping("/my")
    public ResponseEntity<?> getMyReminders(Authentication authentication) {
        try {
            String userId = (String) authentication.getPrincipal();
            log.info("Fetching reminders for user: " + userId);
            List<Reminder> reminders = reminderService.getUserReminders(userId);
            return ResponseEntity.ok(reminders);
        } catch (Exception e) {
            log.error("Error fetching reminders: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/today")
    public ResponseEntity<?> getTodaysReminders(Authentication authentication) {
        try {
            String userId = (String) authentication.getPrincipal();
            log.info("Fetching today's reminders for user: " + userId);
            List<ReminderResponse> reminders = reminderService.getTodaysRemindersResponse(userId);
            return ResponseEntity.ok(reminders);
        } catch (Exception e) {
            log.error("Error fetching today's reminders: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/pending")
    public ResponseEntity<?> getPendingReminders(Authentication authentication) {
        try {
            String userId = (String) authentication.getPrincipal();
            log.info("Fetching pending reminders for user: " + userId);
            List<ReminderResponse> reminders = reminderService.getPendingRemindersResponse(userId);
            return ResponseEntity.ok(reminders);
        } catch (Exception e) {
            log.error("Error fetching pending reminders: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
        }
    }

    @PutMapping("/{id}/taken")
    public ResponseEntity<?> markReminderAsTaken(@PathVariable String id) {
        try {
            log.info("Marking reminder as taken: " + id);
            Reminder reminder = reminderService.markReminderAsTaken(id);
            return ResponseEntity.ok(reminder);
        } catch (Exception e) {
            log.error("Error marking reminder as taken: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }

    @PutMapping("/{id}/missed")
    public ResponseEntity<?> markReminderAsMissed(@PathVariable String id) {
        try {
            log.info("Marking reminder as missed: " + id);
            Reminder reminder = reminderService.markReminderAsMissed(id);
            return ResponseEntity.ok(reminder);
        } catch (Exception e) {
            log.error("Error marking reminder as missed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/history")
    public ResponseEntity<?> getReminderHistory(Authentication authentication) {
        try {
            String userId = (String) authentication.getPrincipal();
            log.info("Fetching reminder history for user: " + userId);
            List<ReminderResponse> reminders = reminderService.getReminderHistory(userId);
            return ResponseEntity.ok(reminders);
        } catch (Exception e) {
            log.error("Error fetching reminder history: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getStats(Authentication authentication) {
        try {
            String userId = (String) authentication.getPrincipal();
            log.info("Fetching reminder stats for user: " + userId);
            Map<String, Long> stats = reminderService.getUserReminderStats(userId);
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            log.error("Error fetching stats: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
        }
    }
}
