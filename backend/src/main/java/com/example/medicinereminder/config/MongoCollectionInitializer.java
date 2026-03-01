package com.example.medicinereminder.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
@Slf4j
public class MongoCollectionInitializer implements CommandLineRunner {

    private final MongoTemplate mongoTemplate;

    public MongoCollectionInitializer(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    @Override
    public void run(String... args) {
        List<String> requiredCollections = Arrays.asList(
                "users",
                "medicines",
                "reminders",
                "medicineLogs"
        );

        for (String collection : requiredCollections) {
            if (!mongoTemplate.collectionExists(collection)) {
                mongoTemplate.createCollection(collection);
                log.info("Created MongoDB collection: {}", collection);
            } else {
                log.info("MongoDB collection already exists: {}", collection);
            }
        }
    }
}
