package com.example.medicinereminder.dto;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MedicineRequest {
    private String name;
    private String dosage;
    private String frequency;
    private List<String> reminderTimes;
    private String startDate;
    private String endDate;
    private String notes;
    private boolean active = true;
}
