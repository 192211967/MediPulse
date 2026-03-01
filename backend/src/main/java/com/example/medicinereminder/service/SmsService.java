package com.example.medicinereminder.service;

import com.twilio.Twilio;
import com.twilio.rest.api.v2010.Account;
import com.twilio.rest.api.v2010.account.Message;
import com.twilio.type.PhoneNumber;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class SmsService {

    @Value("${twilio.account.sid}")
    private String twilioAccountSid;

    @Value("${twilio.auth.token}")
    private String twilioAuthToken;

    @Value("${twilio.phone.number}")
    private String twilioPhoneNumber;

    public void sendMedicineReminder(String toPhoneNumber, String userName, String medicineName, 
                                     String dosage, String scheduledTime) {
        try {
            Twilio.init(twilioAccountSid, twilioAuthToken);

            String messageBody = "Hi " + userName + ", time to take " + medicineName + " - " + 
                    dosage + " at " + scheduledTime + ". Take your medicine now!";

            Message message = Message.creator(
                    new PhoneNumber(toPhoneNumber),      // To number
                    new PhoneNumber(twilioPhoneNumber),  // From number
                    messageBody)                         // SMS body
                    .create();

            log.info("SMS reminder sent successfully: " + message.getSid());
        } catch (Exception e) {
            log.error("Failed to send SMS reminder to: " + toPhoneNumber, e);
        }
    }

    public void sendVerificationSms(String toPhoneNumber, String verificationCode) {
        try {
            Twilio.init(twilioAccountSid, twilioAuthToken);

            String messageBody = "Your Medicine Reminder verification code is: " + verificationCode + 
                    ". Do not share this code with anyone.";

            Message message = Message.creator(
                    new PhoneNumber(toPhoneNumber),
                    new PhoneNumber(twilioPhoneNumber),
                    messageBody)
                    .create();

            log.info("Verification SMS sent successfully: " + message.getSid());
        } catch (Exception e) {
            log.error("Failed to send verification SMS to: " + toPhoneNumber, e);
        }
    }
}
