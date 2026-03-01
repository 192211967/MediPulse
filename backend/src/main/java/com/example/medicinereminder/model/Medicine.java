package com.example.medicinereminder.model;

import java.util.Date;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document(collection = "medicines")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Medicine {

    @Id
    private String id;

    private String userId;

    private String name;

    private String dosage; // e.g., "500mg", "2 tablets"

    private String frequency; // ONCE, TWICE, THRICE, CUSTOM

    private List<String> reminderTimes; // ["08:00", "14:00", "20:00"]

    private String startDate; // YYYY-MM-DD

    private String endDate; // YYYY-MM-DD or null for ongoing

    private String notes;

    private boolean active = true;

    private Date createdAt = new Date();

    private Date updatedAt = new Date();
}
