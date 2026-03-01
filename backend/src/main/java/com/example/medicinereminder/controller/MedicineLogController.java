package com.example.medicinereminder.controller;

import com.example.medicinereminder.model.MedicineLog;
import com.example.medicinereminder.repository.MedicineLogRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/logs")
@Slf4j
@CrossOrigin(origins = "*", maxAge = 3600)
public class MedicineLogController {

    @Autowired
    private MedicineLogRepository medicineLogRepository;

    @GetMapping("/my")
    public ResponseEntity<?> getMyLogs(Authentication authentication) {
        try {
            String userId = (String) authentication.getPrincipal();
            log.info("Fetching medicine logs for user: " + userId);
            List<MedicineLog> logs = medicineLogRepository.findByUserId(userId);
            return ResponseEntity.ok(logs);
        } catch (Exception e) {
            log.error("Error fetching medicine logs: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getStats(Authentication authentication) {
        try {
            String userId = (String) authentication.getPrincipal();
            log.info("Fetching medicine log stats for user: " + userId);
            List<MedicineLog> logs = medicineLogRepository.findByUserId(userId);

            Map<String, Object> stats = new HashMap<>();
            long total = logs.size();
            long taken = logs.stream().filter(l -> "TAKEN".equals(l.getStatus())).count();
            long missed = logs.stream().filter(l -> "MISSED".equals(l.getStatus())).count();
            long skipped = logs.stream().filter(l -> "SKIPPED".equals(l.getStatus())).count();

            stats.put("total", total);
            stats.put("taken", taken);
            stats.put("missed", missed);
            stats.put("skipped", skipped);
            stats.put("adherenceRate", total > 0 ? (taken * 100.0 / total) : 0);

            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            log.error("Error fetching stats: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
        }
    }
}
