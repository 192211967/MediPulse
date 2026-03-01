package com.example.medicinereminder.service;

import com.example.medicinereminder.model.Medicine;
import com.example.medicinereminder.model.Reminder;
import com.example.medicinereminder.model.User;
import com.example.medicinereminder.repository.MedicineRepository;
import com.example.medicinereminder.repository.ReminderRepository;
import com.example.medicinereminder.repository.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Slf4j
public class SchedulerService {

    @Autowired
    private MedicineRepository medicineRepository;

    @Autowired
    private ReminderRepository reminderRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private SmsService smsService;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    // Run every minute: "0 * * * * *"
    @Scheduled(cron = "0 * * * * *")
    public void checkAndSendReminders() {
        log.info("Scheduler running at: " + new Date());

        try {
            LocalTime currentTime = LocalTime.now();
            LocalDate currentDate = LocalDate.now();
            String currentTimeSlot = currentTime.format(DateTimeFormatter.ofPattern("HH:mm"));
            String formattedDate = currentDate.format(DateTimeFormatter.ofPattern("yyyy-MM-dd"));

            // Get all active medicines
            List<Medicine> activeMedicines = medicineRepository.findAll()
                    .stream()
                    .filter(m -> m.isActive())
                    .collect(Collectors.toList());

            for (Medicine medicine : activeMedicines) {
                // Check if the medicine is active for this date
                if (!isMediacineDateValid(medicine, formattedDate)) {
                    continue;
                }

                // Check if reminder time matches
                if (medicine.getReminderTimes() != null) {
                    for (String reminderTime : medicine.getReminderTimes()) {
                        String normalizedReminderTime = normalizeReminderTime(reminderTime);
                        if (normalizedReminderTime != null && normalizedReminderTime.equals(currentTimeSlot)) {
                            // Create reminder and send notifications
                            sendReminder(medicine, normalizedReminderTime, formattedDate);
                        }
                    }
                }
            }
        } catch (Exception e) {
            log.error("Error in scheduler: ", e);
        }
    }

    private String normalizeReminderTime(String reminderTime) {
        if (reminderTime == null || reminderTime.trim().isEmpty()) {
            return null;
        }
        try {
            LocalTime parsedTime = LocalTime.parse(reminderTime.trim(), DateTimeFormatter.ofPattern("H:mm"));
            return parsedTime.format(DateTimeFormatter.ofPattern("HH:mm"));
        } catch (Exception e) {
            log.warn("Skipping invalid reminder time format: {}", reminderTime);
            return null;
        }
    }

    private boolean isMediacineDateValid(Medicine medicine, String currentDate) {
        String startDate = medicine.getStartDate();
        String endDate = medicine.getEndDate();

        LocalDate current = LocalDate.parse(currentDate);
        LocalDate start = LocalDate.parse(startDate);
        LocalDate end = endDate != null ? LocalDate.parse(endDate) : LocalDate.now().plusYears(10);

        return !current.isBefore(start) && !current.isAfter(end);
    }

    private void sendReminder(Medicine medicine, String reminderTime, String scheduledDate) {
        try {
            boolean reminderAlreadyCreated = reminderRepository
                    .existsByUserIdAndMedicineIdAndScheduledDateAndScheduledTime(
                            medicine.getUserId(),
                            medicine.getId(),
                            scheduledDate,
                            reminderTime
                    );
            if (reminderAlreadyCreated) {
                log.debug("Reminder already exists for medicine {} at {} on {}", medicine.getId(), reminderTime, scheduledDate);
                return;
            }

            // Create reminder record
            Reminder reminder = new Reminder();
            reminder.setUserId(medicine.getUserId());
            reminder.setMedicineId(medicine.getId());
            reminder.setMedicineName(medicine.getName());
            reminder.setDosage(medicine.getDosage());
            reminder.setScheduledTime(reminderTime);
            reminder.setScheduledDate(scheduledDate);
            reminder.setStatus("PENDING");
            reminder.setNotificationTypes(Arrays.asList("EMAIL", "SMS", "BROWSER"));
            reminder.setSentAt(new Date());
            reminder.setCreatedAt(new Date());
            reminder.setUpdatedAt(new Date());

            Reminder savedReminder = reminderRepository.save(reminder);
            log.info("Reminder created: " + savedReminder.getId());

            // Get user details
            Optional<User> userOptional = userRepository.findById(medicine.getUserId());
            if (!userOptional.isPresent()) {
                log.warn("User not found for medicine: " + medicine.getId());
                return;
            }

            User user = userOptional.get();

            // Send Email notification
            emailService.sendMedicineReminder(user.getEmail(), user.getName(), 
                    medicine.getName(), medicine.getDosage(), reminderTime);

            // Send SMS notification
            if (user.getPhone() != null && !user.getPhone().isEmpty()) {
                smsService.sendMedicineReminder(user.getPhone(), user.getName(), 
                        medicine.getName(), medicine.getDosage(), reminderTime);
            }

            // Send WebSocket message
            String topic = "/topic/reminders/" + medicine.getUserId();
            messagingTemplate.convertAndSend(topic, savedReminder);
            log.info("WebSocket message sent to: " + topic);

        } catch (Exception e) {
            log.error("Error sending reminder for medicine: " + medicine.getId(), e);
        }
    }
}
