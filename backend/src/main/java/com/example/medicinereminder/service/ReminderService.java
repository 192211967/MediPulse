package com.example.medicinereminder.service;

import com.example.medicinereminder.dto.ReminderResponse;
import com.example.medicinereminder.exception.ResourceNotFoundException;
import com.example.medicinereminder.model.Reminder;
import com.example.medicinereminder.repository.ReminderRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Slf4j
public class ReminderService {

    @Autowired
    private ReminderRepository reminderRepository;

    public List<Reminder> getUserReminders(String userId) {
        List<Reminder> reminders = reminderRepository.findByUserId(userId);
        log.info("Retrieved " + reminders.size() + " reminders for user: " + userId);
        return reminders;
    }

    public List<Reminder> getTodaysReminders(String userId) {
        String todayDate = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd"));
        List<Reminder> reminders = reminderRepository.findByUserIdAndScheduledDate(userId, todayDate);
        log.info("Retrieved " + reminders.size() + " today's reminders for user: " + userId);
        return reminders;
    }

    public List<ReminderResponse> getTodaysRemindersResponse(String userId) {
        return getTodaysReminders(userId)
                .stream()
                .map(this::mapToReminderResponse)
                .collect(Collectors.toList());
    }

    public List<ReminderResponse> getPendingRemindersResponse(String userId) {
        List<Reminder> reminders = reminderRepository.findByUserIdAndStatus(userId, "PENDING");
        return reminders.stream()
                .map(this::mapToReminderResponse)
                .collect(Collectors.toList());
    }

    public List<ReminderResponse> getReminderHistory(String userId) {
        List<Reminder> reminders = reminderRepository.findByUserId(userId);
        return reminders.stream()
                .map(this::mapToReminderResponse)
                .collect(Collectors.toList());
    }

    public Reminder markReminderAsTaken(String reminderId) {
        Reminder reminder = getReminderById(reminderId);
        reminder.setStatus("TAKEN");
        reminder.setTakenAt(new Date());
        reminder.setUpdatedAt(new Date());

        Reminder updatedReminder = reminderRepository.save(reminder);
        log.info("Reminder marked as taken: " + reminderId);
        return updatedReminder;
    }

    public Reminder markReminderAsMissed(String reminderId) {
        Reminder reminder = getReminderById(reminderId);
        reminder.setStatus("MISSED");
        reminder.setUpdatedAt(new Date());

        Reminder updatedReminder = reminderRepository.save(reminder);
        log.info("Reminder marked as missed: " + reminderId);
        return updatedReminder;
    }

    public Reminder getReminderById(String reminderId) {
        return reminderRepository.findById(reminderId)
                .orElseThrow(() -> new ResourceNotFoundException("Reminder not found with id: " + reminderId));
    }

    public Map<String, Long> getUserReminderStats(String userId) {
        List<Reminder> reminders = getUserReminders(userId);

        Map<String, Long> stats = new HashMap<>();
        stats.put("total", (long) reminders.size());
        stats.put("taken", reminders.stream().filter(r -> "TAKEN".equals(r.getStatus())).count());
        stats.put("missed", reminders.stream().filter(r -> "MISSED".equals(r.getStatus())).count());
        stats.put("pending", reminders.stream().filter(r -> "PENDING".equals(r.getStatus())).count());

        log.info("Retrieved reminder stats for user: " + userId);
        return stats;
    }

    private ReminderResponse mapToReminderResponse(Reminder reminder) {
        return new ReminderResponse(
                reminder.getId(),
                reminder.getMedicineId(),
                reminder.getMedicineName(),
                reminder.getDosage(),
                reminder.getScheduledTime(),
                reminder.getScheduledDate(),
                reminder.getStatus(),
                reminder.getNotificationTypes()
        );
    }
}
