package com.example.medicinereminder.dto;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReminderResponse {
    private String id;
    private String medicineId;
    private String medicineName;
    private String dosage;
    private String scheduledTime;
    private String scheduledDate;
    private String status;
    private List<String> notificationTypes;
}
