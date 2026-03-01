package com.example.medicinereminder.model;

import java.util.Date;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document(collection = "reminders")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Reminder {

    @Id
    private String id;

    private String userId;

    private String medicineId;

    private String medicineName;

    private String dosage;

    private String scheduledTime; // HH:mm format

    private String scheduledDate; // YYYY-MM-DD format

    private String status; // PENDING, SENT, TAKEN, MISSED

    private List<String> notificationTypes; // EMAIL, SMS, BROWSER

    private Date sentAt;

    private Date takenAt;

    private Date createdAt = new Date();

    private Date updatedAt = new Date();
}
