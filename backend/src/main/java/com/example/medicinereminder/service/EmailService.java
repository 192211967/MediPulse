package com.example.medicinereminder.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import javax.mail.internet.MimeMessage;

@Service
@Slf4j
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    public void sendMedicineReminder(String toEmail, String userName, String medicineName, 
                                      String dosage, String scheduledTime) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromEmail);
            helper.setTo(toEmail);
            helper.setSubject("Medicine Reminder - Time to take " + medicineName);

            String htmlContent = buildHtmlEmail(userName, medicineName, dosage, scheduledTime);
            helper.setText(htmlContent, true);

            mailSender.send(message);
            log.info("Medicine reminder email sent to: " + toEmail);
        } catch (Exception e) {
            log.error("Failed to send medicine reminder email to: " + toEmail, e);
        }
    }

    public void sendRegistrationEmail(String toEmail, String userName) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("Welcome to Medicine Reminder System");
            message.setText("Dear " + userName + ",\n\n" +
                    "Welcome to the Medicine Reminder System!\n\n" +
                    "Your account has been successfully created. You can now log in and start managing your medicines.\n\n" +
                    "Best Regards,\n" +
                    "Medicine Reminder Team");

            mailSender.send(message);
            log.info("Registration email sent to: " + toEmail);
        } catch (Exception e) {
            log.error("Failed to send registration email to: " + toEmail, e);
        }
    }

    private String buildHtmlEmail(String userName, String medicineName, String dosage, String scheduledTime) {
        return "<html>\n" +
                "<head></head>\n" +
                "<body>\n" +
                "<div style='font-family: Arial, sans-serif; padding: 20px;'>\n" +
                "<h2 style='color: #333;'>Medicine Reminder</h2>\n" +
                "<p style='color: #666; font-size: 16px;'>Dear " + userName + ",</p>\n" +
                "<p style='color: #666; font-size: 16px;'>\n" +
                "It's time to take your medicine!\n" +
                "</p>\n" +
                "<div style='background-color: #f0f0f0; padding: 15px; border-radius: 5px; margin: 20px 0;'>\n" +
                "<p><strong>Medicine Name:</strong> " + medicineName + "</p>\n" +
                "<p><strong>Dosage:</strong> " + dosage + "</p>\n" +
                "<p><strong>Scheduled Time:</strong> " + scheduledTime + "</p>\n" +
                "</div>\n" +
                "<p style='color: #666; font-size: 14px;'>\n" +
                "Please take your medicine as scheduled. If you have any questions, contact your healthcare provider.\n" +
                "</p>\n" +
                "<p style='color: #999; font-size: 12px; margin-top: 30px;'>\n" +
                "This is an automated reminder from the Medicine Reminder System.\n" +
                "</p>\n" +
                "</div>\n" +
                "</body>\n" +
                "</html>";
    }
}
