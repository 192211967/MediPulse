# Medicine Reminder System 💊

A full-stack medical reminder application with real-time notifications and alarm alerts. Built with Spring Boot backend, React frontend, and MongoDB database.

## 🎯 Features

- **User Authentication**: Secure JWT-based authentication
- **Medicine Management**: Add, edit, delete, and manage medications
- **Smart Reminders**: Set multiple reminder times per medicine
- **Real-time Notifications**: WebSocket-based instant alerts
- **Multi-Channel Notifications**:
  - Email notifications via Gmail SMTP
  - SMS notifications via Twilio API
  - Browser push notifications
  - Audio alarm alerts
- **Dashboard**: Real-time view of today's reminders and statistics
- **Medication Adherence Tracking**: Track taken vs missed medicines
- **Statistics & Charts**: Visual analytics with Recharts
- **Admin Panel**: System-wide statistics and user management
- **Cron Scheduler**: Automatic reminder generation every minute

## 🏗️ Tech Stack

### Backend
- **Framework**: Spring Boot 2.7.14
- **Database**: MongoDB Atlas
- **Security**: Spring Security + JWT
- **Real-time**: WebSocket (STOMP)
- **Email**: JavaMailSender (Gmail SMTP)
- **SMS**: Twilio Java SDK
- **Scheduler**: Spring @Scheduled
- **Build**: Maven

### Frontend
- **Library**: React 18.2
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Real-time**: SockJS + Stomp
- **UI Components**: Tailwind CSS
- **Notifications**: React Toastify
- **Charts**: Recharts
- **Audio**: Web Audio API
- **Build**: React Scripts

## 📋 Project Structure

```
MedicineReminder/
├── backend/
│   ├── pom.xml
│   └── src/
│       └── main/
│           ├── java/com/example/medicinereminder/
│           │   ├── controller/       → REST endpoints
│           │   ├── model/            → Database entities
│           │   ├── dto/              → Data transfer objects
│           │   ├── repository/       → MongoDB repositories
│           │   ├── service/          → Business logic
│           │   ├── security/         → JWT & Spring Security
│           │   ├── websocket/        → WebSocket config
│           │   ├── exception/        → Error handling
│           │   └── MedicineReminderApplication.java
│           └── resources/
│               └── application.properties
├── frontend/
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── src/
│       ├── pages/
│       ├── components/
│       ├── services/
│       ├── context/
│       ├── hooks/
│       ├── utils/
│       └── App.jsx
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Java 11 or higher
- Node.js 16 or higher
- Maven
- npm or yarn
- MongoDB Atlas account
- Gmail account (for email notifications)
- Twilio account (for SMS notifications)

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Configure application.properties**
   ```bash
   # Set your MongoDB connection
   spring.data.mongodb.uri=mongodb+srv://username:password@cluster.mongodb.net/medicinereminder
   
   # Gmail SMTP settings
   spring.mail.username=your_email@gmail.com
   spring.mail.password=your_app_password
   
   # Twilio settings
   twilio.account.sid=your_sid
   twilio.auth.token=your_token
   twilio.phone.number=+1234567890
   
   # JWT secret
   jwt.secret=your_secret_key
   jwt.expiration=86400000
   ```

3. **Build and run**
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

   Backend will run on `http://localhost:8080`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

   Frontend will run on `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/validate` - Validate JWT token

### Medicine Endpoints
- `POST /api/medicines/add` - Add new medicine
- `GET /api/medicines/my` - Get user's medicines
- `GET /api/medicines/{id}` - Get medicine details
- `PUT /api/medicines/{id}` - Update medicine
- `DELETE /api/medicines/{id}` - Delete medicine
- `PUT /api/medicines/{id}/toggle` - Toggle medicine active status

### Reminder Endpoints
- `GET /api/reminders/my` - Get all reminders
- `GET /api/reminders/today` - Get today's reminders
- `GET /api/reminders/pending` - Get pending reminders
- `PUT /api/reminders/{id}/taken` - Mark reminder as taken
- `PUT /api/reminders/{id}/missed` - Mark reminder as missed
- `GET /api/reminders/history` - Get reminder history
- `GET /api/reminders/stats` - Get reminder statistics

### Logs Endpoints
- `GET /api/logs/my` - Get medicine logs
- `GET /api/logs/stats` - Get log statistics

### Admin Endpoints
- `GET /api/admin/users` - Get all users
- `GET /api/admin/medicines` - Get all medicines
- `GET /api/admin/reminders` - Get all reminders
- `GET /api/admin/dashboard` - Get dashboard stats

## 🔧 Configuration Details

### MongoDB Collections

**users**
- id, name, email, password, phone, role, createdAt, updatedAt, active

**medicines**
- id, userId, name, dosage, frequency, reminderTimes, startDate, endDate, notes, active, createdAt, updatedAt

**reminders**
- id, userId, medicineId, medicineName, dosage, scheduledTime, scheduledDate, status, notificationTypes, sentAt, takenAt, createdAt, updatedAt

**medicineLogs**
- id, userId, medicineId, medicineName, dosage, takenAt, status, notes, createdAt

### Cron Scheduler

The scheduler runs every minute (`0 * * * * *`) to:
1. Check all active medicines
2. Match current time with reminder times
3. Create reminder records
4. Send email and SMS notifications
5. Push WebSocket messages to connected clients

### WebSocket Connection

- **Endpoint**: `/ws`
- **Topic**: `/topic/reminders/{userId}`
- **Message Format**: Reminder object
- **Trigger**: When scheduler detects a reminder time match

## 🔐 Security

- **JWT Token**: Valid for 24 hours (configurable)
- **Password Encryption**: BCrypt hashing
- **CORS**: Enabled for frontend domain
- **Request Validation**: Spring validation framework
- **Role-based Access**: USER and ADMIN roles

## 📱 Notifications

### Email
- Sent via Gmail SMTP
- HTML formatted emails
- Contains medicine name, dosage, and scheduled time

### SMS
- Sent via Twilio API
- Character limit: 160 characters
- Includes medicine details and reminder

### Browser
- Push notifications (requires permission)
- Toast notifications (via React Toastify)
- Audio alarm (Web Audio API - 800 Hz frequency)

## 🧪 Testing

### Test User Login
```
Email: test@example.com
Password: test123
```

### Adding a Test Medicine
1. Login to http://localhost:3000
2. Go to "Add Medicine"
3. Fill in details:
   - Name: Aspirin
   - Dosage: 500mg
   - Reminder Times: 08:00, 14:00, 20:00
   - Start Date: Today
4. Submit form

### Testing Reminders
- Reminders trigger at the schedule time
- Scheduler runs every minute
- Check backend logs for scheduler execution
- Frontend shows AlarmPopup when reminder is received via WebSocket

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error**
- Verify MongoDB Atlas credentials
- Check whitelist IP in MongoDB Atlas
- Ensure database name is correct

**JWT Token Validation Failed**
- Check JWT secret matches between request and config
- Verify token hasn't expired
- Check Authorization header format: `Bearer {token}`

**Email/SMS Not Sending**
- Verify Gmail app password (not regular password)
- Enable "Less secure" apps if using regular password
- Check Twilio account balance and credentials
- Verify phone number format includes country code

### Frontend Issues

**WebSocket Connection Failed**
- Backend must be running on port 8080
- Check CORS configuration in SecurityConfig
- Verify WebSocket is not blocked by firewall

**Reminders Not Triggering**
- Check backend logs for scheduler execution
- Verify medicine start date is today or before
- Check reminder times match current hour

**Notifications Not Appearing**
- Allow browser notifications when prompted
- Check browser notification settings
- Ensure frontend is running on https or localhost

## 📊 Monitoring

### Backend Logs
Check logs for:
- Scheduler execution: "Scheduler running at"
- Reminder creation: "Reminder created"
- WebSocket messages: "WebSocket message sent"
- Email sending: "email sent to"

### Database
Monitor collections in MongoDB Atlas:
- Users registered
- Medicines added
- Reminders generated
- Logs created

## 🚀 Deployment

### Backend (Heroku/AWS)
```bash
mvn clean package
# Deploy JAR file
```

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy build directory
```

### Environment Variables
Set in deployment platform:
- `MONGODB_URI`
- `JWT_SECRET`
- `MAIL_USERNAME`
- `MAIL_PASSWORD`
- `TWILIO_ACCOUNT_SID`
- `TWILIO_AUTH_TOKEN`
- `TWILIO_PHONE_NUMBER`

## 📄 License

This project is open-source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review backend logs
3. Check browser console for frontend errors
4. Create an issue on GitHub

## 🎓 Learning Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://react.dev)
- [MongoDB Manual](https://docs.mongodb.com/manual)
- [JWT Guide](https://jwt.io/introduction)
- [Tailwind CSS](https://tailwindcss.com)
- [WebSocket Protocol](https://en.wikipedia.org/wiki/WebSocket)

---

**Last Updated**: March 2026
**Version**: 1.0.0
**Status**: Production Ready ✅
