package com.example.medicinereminder.websocket;

import com.example.medicinereminder.model.Reminder;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
@Slf4j
public class ReminderWebSocketController {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    public void sendReminderNotification(String userId, Reminder reminder) {
        try {
            String topic = "/topic/reminders/" + userId;
            messagingTemplate.convertAndSend(topic, reminder);
            log.info("WebSocket reminder sent to user: " + userId);
        } catch (Exception e) {
            log.error("Error sending WebSocket message: ", e);
        }
    }
}
