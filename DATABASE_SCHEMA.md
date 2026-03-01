# Database Schema Documentation

## Collections Overview

### 1. Users Collection
Stores user account information and authentication details.

```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, indexed),
  password: String (hashed with BCrypt),
  phone: String,
  role: String (enum: "USER", "ADMIN"),
  createdAt: Date,
  updatedAt: Date,
  active: Boolean (default: true)
}
```

**Indexes:**
- `email` (unique)

**Sample Document:**
```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439011"),
  name: "John Doe",
  email: "john@example.com",
  password: "$2a$10$...", // BCrypt hash
  phone: "+1-555-0123",
  role: "USER",
  createdAt: ISODate("2024-01-15T10:30:00Z"),
  updatedAt: ISODate("2024-01-15T10:30:00Z"),
  active: true
}
```

---

### 2. Medicines Collection
Stores medication information for each user.

```javascript
{
  _id: ObjectId,
  userId: String (indexed),
  name: String,
  dosage: String,
  frequency: String (enum: "ONCE", "TWICE", "THRICE", "CUSTOM"),
  reminderTimes: Array<String>, // ["08:00", "14:00", "20:00"]
  startDate: String (YYYY-MM-DD),
  endDate: String (YYYY-MM-DD or null),
  notes: String,
  active: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`
- `userId + active`

**Sample Document:**
```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439012"),
  userId: "507f1f77bcf86cd799439011",
  name: "Aspirin",
  dosage: "500mg",
  frequency: "TWICE",
  reminderTimes: ["08:00", "20:00"],
  startDate: "2024-01-15",
  endDate: "2024-03-15",
  notes: "Take with food, avoid dairy",
  active: true,
  createdAt: ISODate("2024-01-15T10:35:00Z"),
  updatedAt: ISODate("2024-01-15T10:35:00Z")
}
```

---

### 3. Reminders Collection
Stores scheduled reminder instances.

```javascript
{
  _id: ObjectId,
  userId: String (indexed),
  medicineId: String (indexed),
  medicineName: String,
  dosage: String,
  scheduledTime: String (HH:mm format),
  scheduledDate: String (YYYY-MM-DD format),
  status: String (enum: "PENDING", "SENT", "TAKEN", "MISSED"),
  notificationTypes: Array<String>, // ["EMAIL", "SMS", "BROWSER"]
  sentAt: Date (when notification was sent),
  takenAt: Date (when user marked as taken),
  createdAt: Date (when reminder was created),
  updatedAt: Date
}
```

**Indexes:**
- `userId`
- `userId + scheduledDate`
- `scheduledDate + status`
- `userId + status`

**Sample Document:**
```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439013"),
  userId: "507f1f77bcf86cd799439011",
  medicineId: "507f1f77bcf86cd799439012",
  medicineName: "Aspirin",
  dosage: "500mg",
  scheduledTime: "08:00",
  scheduledDate: "2024-01-18",
  status: "TAKEN",
  notificationTypes: ["EMAIL", "SMS", "BROWSER"],
  sentAt: ISODate("2024-01-18T08:00:15Z"),
  takenAt: ISODate("2024-01-18T08:05:22Z"),
  createdAt: ISODate("2024-01-18T08:00:00Z"),
  updatedAt: ISODate("2024-01-18T08:05:22Z")
}
```

---

### 4. MedicineLogs Collection
Tracks actual medicine consumption history.

```javascript
{
  _id: ObjectId,
  userId: String (indexed),
  medicineId: String (indexed),
  medicineName: String,
  dosage: String,
  takenAt: Date,
  status: String (enum: "TAKEN", "MISSED", "SKIPPED"),
  notes: String (optional user notes),
  createdAt: Date
}
```

**Indexes:**
- `userId`
- `userId + status`
- `medicineId`

**Sample Document:**
```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439014"),
  userId: "507f1f77bcf86cd799439011",
  medicineId: "507f1f77bcf86cd799439012",
  medicineName: "Aspirin",
  dosage: "500mg",
  takenAt: ISODate("2024-01-18T08:05:22Z"),
  status: "TAKEN",
  notes: "Took with breakfast",
  createdAt: ISODate("2024-01-18T08:05:22Z")
}
```

---

## Database Relationships

```
Users (1) → (Many) Medicines
Users (1) → (Many) Reminders
Users (1) → (Many) MedicineLogs
Medicines (1) → (Many) Reminders
Medicines (1) → (Many) MedicineLogs
```

## Query Patterns

### Get Today's Reminders for User
```javascript
db.reminders.find({
  userId: "user_id",
  scheduledDate: "2024-01-18",
  status: { $in: ["PENDING", "SENT"] }
})
```

### Get User's Medicines
```javascript
db.medicines.find({
  userId: "user_id",
  active: true
})
```

### Get Reminder Stats
```javascript
db.reminders.aggregate([
  { $match: { userId: "user_id" } },
  { $group: {
      _id: "$status",
      count: { $sum: 1 }
    }
  }
])
```

### Get Daily Adherence Rate
```javascript
db.reminders.aggregate([
  { $match: {
      userId: "user_id",
      scheduledDate: "2024-01-18"
    }
  },
  { $group: {
      _id: null,
      taken: {
        $sum: { $cond: [{ $eq: ["$status", "TAKEN"] }, 1, 0] }
      },
      total: { $sum: 1 }
    }
  }
])
```

## Data Retention Policy

- **User Data**: Keep indefinitely (user can request deletion)
- **Reminders**: Keep for 1 year, then archive
- **Medicine Logs**: Keep for 3 years for records
- **Inactive Users**: Mark inactive after 2 years of no login

## Backup Strategy

- **Frequency**: Daily automated backups
- **Retention**: 30 days
- **Backup Type**: Full snapshot + incremental
- **Recovery Time**: < 1 hour

---

**Last Updated**: March 2026
