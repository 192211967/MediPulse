package com.example.medicinereminder.controller;

import com.example.medicinereminder.dto.MedicineRequest;
import com.example.medicinereminder.model.Medicine;
import com.example.medicinereminder.service.MedicineService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/medicines")
@Slf4j
@CrossOrigin(origins = "*", maxAge = 3600)
public class MedicineController {

    @Autowired
    private MedicineService medicineService;

    @PostMapping("/add")
    public ResponseEntity<?> addMedicine(@RequestBody MedicineRequest request, Authentication authentication) {
        try {
            String userId = (String) authentication.getPrincipal();
            log.info("Adding medicine for user: " + userId);
            Medicine medicine = medicineService.addMedicine(userId, request);
            return ResponseEntity.status(HttpStatus.CREATED).body(medicine);
        } catch (Exception e) {
            log.error("Error adding medicine: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/my")
    public ResponseEntity<?> getMyMedicines(Authentication authentication) {
        try {
            String userId = (String) authentication.getPrincipal();
            log.info("Fetching medicines for user: " + userId);
            List<Medicine> medicines = medicineService.getUserMedicines(userId);
            return ResponseEntity.ok(medicines);
        } catch (Exception e) {
            log.error("Error fetching medicines: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getMedicineById(@PathVariable String id) {
        try {
            log.info("Fetching medicine: " + id);
            Medicine medicine = medicineService.getMedicineById(id);
            return ResponseEntity.ok(medicine);
        } catch (Exception e) {
            log.error("Error fetching medicine: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Error: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateMedicine(@PathVariable String id, @RequestBody MedicineRequest request) {
        try {
            log.info("Updating medicine: " + id);
            Medicine medicine = medicineService.updateMedicine(id, request);
            return ResponseEntity.ok(medicine);
        } catch (Exception e) {
            log.error("Error updating medicine: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMedicine(@PathVariable String id) {
        try {
            log.info("Deleting medicine: " + id);
            medicineService.deleteMedicine(id);
            return ResponseEntity.ok("Medicine deleted successfully");
        } catch (Exception e) {
            log.error("Error deleting medicine: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }

    @PutMapping("/{id}/toggle")
    public ResponseEntity<?> toggleMedicineActive(@PathVariable String id) {
        try {
            log.info("Toggling medicine active status: " + id);
            Medicine medicine = medicineService.toggleMedicineActive(id);
            return ResponseEntity.ok(medicine);
        } catch (Exception e) {
            log.error("Error toggling medicine: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }
}
