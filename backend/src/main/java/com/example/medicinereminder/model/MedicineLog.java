package com.example.medicinereminder.model;

import java.util.Date;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document(collection = "medicineLogs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MedicineLog {

    @Id
    private String id;

    private String userId;

    private String medicineId;

    private String medicineName;

    private String dosage;

    private Date takenAt;

    private String status; // TAKEN, MISSED, SKIPPED

    private String notes;

    private Date createdAt = new Date();
}
