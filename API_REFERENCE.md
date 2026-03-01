# API Reference Documentation

## Base URL
```
http://localhost:8080/api
```

## Authentication
All endpoints except `/auth/**` require JWT token in header:
```
Authorization: Bearer {token}
```

---

## Auth Endpoints

### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure_password",
  "phone": "+1234567890"
}
```

**Response (201 Created):**
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "userId": "507f1f77bcf86cd799439011",
  "email": "john@example.com",
  "name": "John Doe",
  "role": "USER"
}
```

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "secure_password"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "userId": "507f1f77bcf86cd799439011",
  "email": "john@example.com",
  "name": "John Doe",
  "role": "USER"
}
```

### Validate Token
```http
GET /auth/validate
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "status": "valid"
}
```

---

## Medicine Endpoints

### Add Medicine
```http
POST /medicines/add
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Aspirin",
  "dosage": "500mg",
  "frequency": "TWICE",
  "reminderTimes": ["08:00", "20:00"],
  "startDate": "2024-01-15",
  "endDate": "2024-03-15",
  "notes": "Take with food",
  "active": true
}
```

**Response (201 Created):**
```json
{
  "id": "507f1f77bcf86cd799439012",
  "userId": "507f1f77bcf86cd799439011",
  "name": "Aspirin",
  "dosage": "500mg",
  "frequency": "TWICE",
  "reminderTimes": ["08:00", "20:00"],
  "startDate": "2024-01-15",
  "endDate": "2024-03-15",
  "notes": "Take with food",
  "active": true,
  "createdAt": "2024-01-15T10:35:00Z",
  "updatedAt": "2024-01-15T10:35:00Z"
}
```

### Get My Medicines
```http
GET /medicines/my
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": "507f1f77bcf86cd799439012",
    "name": "Aspirin",
    "dosage": "500mg",
    "frequency": "TWICE",
    "reminderTimes": ["08:00", "20:00"],
    "active": true
  }
]
```

### Get Medicine by ID
```http
GET /medicines/{id}
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "id": "507f1f77bcf86cd799439012",
  "name": "Aspirin",
  "dosage": "500mg",
  "frequency": "TWICE",
  "reminderTimes": ["08:00", "20:00"],
  "startDate": "2024-01-15",
  "endDate": "2024-03-15",
  "notes": "Take with food",
  "active": true,
  "createdAt": "2024-01-15T10:35:00Z",
  "updatedAt": "2024-01-15T10:35:00Z"
}
```

### Update Medicine
```http
PUT /medicines/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Aspirin",
  "dosage": "250mg",
  "frequency": "ONCE",
  "reminderTimes": ["12:00"],
  "startDate": "2024-01-15",
  "endDate": "2024-04-15",
  "notes": "Take after breakfast",
  "active": true
}
```

**Response (200 OK):**
```json
{
  "id": "507f1f77bcf86cd799439012",
  "name": "Aspirin",
  "dosage": "250mg",
  "updatedAt": "2024-01-16T14:20:00Z"
}
```

### Delete Medicine
```http
DELETE /medicines/{id}
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "message": "Medicine deleted successfully"
}
```

### Toggle Medicine Active
```http
PUT /medicines/{id}/toggle
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "id": "507f1f77bcf86cd799439012",
  "active": false,
  "updatedAt": "2024-01-16T14:22:00Z"
}
```

---

## Reminder Endpoints

### Get My Reminders
```http
GET /reminders/my
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": "507f1f77bcf86cd799439013",
    "medicineId": "507f1f77bcf86cd799439012",
    "medicineName": "Aspirin",
    "dosage": "500mg",
    "scheduledTime": "08:00",
    "scheduledDate": "2024-01-18",
    "status": "PENDING",
    "notificationTypes": ["EMAIL", "SMS", "BROWSER"]
  }
]
```

### Get Today's Reminders
```http
GET /reminders/today
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": "507f1f77bcf86cd799439013",
    "medicineName": "Aspirin",
    "dosage": "500mg",
    "scheduledTime": "08:00",
    "scheduledDate": "2024-01-18",
    "status": "SENT"
  }
]
```

### Get Pending Reminders
```http
GET /reminders/pending
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": "507f1f77bcf86cd799439013",
    "medicineName": "Aspirin",
    "status": "PENDING"
  }
]
```

### Mark Reminder as Taken
```http
PUT /reminders/{id}/taken
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "id": "507f1f77bcf86cd799439013",
  "status": "TAKEN",
  "takenAt": "2024-01-18T08:05:22Z"
}
```

### Mark Reminder as Missed
```http
PUT /reminders/{id}/missed
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "id": "507f1f77bcf86cd799439013",
  "status": "MISSED",
  "updatedAt": "2024-01-18T10:30:00Z"
}
```

### Get Reminder History
```http
GET /reminders/history
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": "507f1f77bcf86cd799439013",
    "medicineName": "Aspirin",
    "scheduledDate": "2024-01-18",
    "status": "TAKEN"
  }
]
```

### Get Reminder Stats
```http
GET /reminders/stats
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "total": 45,
  "taken": 38,
  "missed": 5,
  "pending": 2
}
```

---

## Logs Endpoints

### Get My Logs
```http
GET /logs/my
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": "507f1f77bcf86cd799439014",
    "medicineId": "507f1f77bcf86cd799439012",
    "medicineName": "Aspirin",
    "dosage": "500mg",
    "takenAt": "2024-01-18T08:05:22Z",
    "status": "TAKEN"
  }
]
```

### Get Logs Statistics
```http
GET /logs/stats
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "total": 50,
  "taken": 42,
  "missed": 6,
  "skipped": 2,
  "adherenceRate": 84.0
}
```

---

## Admin Endpoints

### Get All Users
```http
GET /admin/users
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "USER",
    "active": true
  }
]
```

### Get All Medicines
```http
GET /admin/medicines
Authorization: Bearer {token}
```

### Get All Reminders
```http
GET /admin/reminders
Authorization: Bearer {token}
```

### Get Dashboard Stats
```http
GET /admin/dashboard
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "totalUsers": 25,
  "totalMedicines": 78,
  "totalReminders": 1250
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "timestamp": "2024-01-18T10:30:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed"
}
```

### 401 Unauthorized
```json
{
  "timestamp": "2024-01-18T10:30:00Z",
  "status": 401,
  "error": "Unauthorized",
  "message": "Invalid or expired token"
}
```

### 404 Not Found
```json
{
  "timestamp": "2024-01-18T10:30:00Z",
  "status": 404,
  "error": "Not Found",
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "timestamp": "2024-01-18T10:30:00Z",
  "status": 500,
  "error": "Internal Server Error",
  "message": "An unexpected error occurred"
}
```

---

**Last Updated**: March 2026
