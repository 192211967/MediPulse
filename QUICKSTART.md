# Quick Start Guide 🚀

## Prerequisites Checklist

- [ ] Java 11+ installed (`java -version`)
- [ ] Node.js 16+ installed (`node -v`)
- [ ] npm 8+ installed (`npm -v`)
- [ ] Maven installed (`mvn -v`)
- [ ] MongoDB Atlas account created
- [ ] Gmail account with app password generated
- [ ] Twilio account with credentials

## Step-by-Step Setup

### 1. Backend Configuration

**Step 1.1: Clone/Navigate to project**
```bash
cd MedicineReminder/backend
```

**Step 1.2: Configure MongoDB**
- Go to MongoDB Atlas (https://www.mongodb.com/cloud/atlas)
- Create a cluster
- Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/medicinereminder`

**Step 1.3: Configure Gmail**
- Enable 2-Factor Authentication on Gmail
- Generate App Password (https://support.google.com/accounts/answer/185833)
- Copy the 16-character app password

**Step 1.4: Configure Twilio**
- Sign up at https://www.twilio.com
- Get Account SID and Auth Token
- Get a Twilio phone number (+1.....)

**Step 1.5: Update application.properties**
```properties
# File: src/main/resources/application.properties

spring.data.mongodb.uri=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/medicinereminder
spring.data.mongodb.database=medicinereminder

spring.mail.username=your_email@gmail.com
spring.mail.password=your_16_char_app_password

twilio.account.sid=YOUR_ACCOUNT_SID
twilio.auth.token=YOUR_AUTH_TOKEN
twilio.phone.number=+1234567890

jwt.secret=your_secure_secret_key_here_minimum_32_chars
jwt.expiration=86400000
```

**Step 1.6: Build and Run Backend**
```bash
# Build
mvn clean install

# Run
mvn spring-boot:run

# Or run JAR directly
java -jar target/medicinereminder-1.0.0.jar
```

✅ Backend should be running on `http://localhost:8080`

### 2. Frontend Configuration

**Step 2.1: Navigate to frontend**
```bash
cd ../frontend
```

**Step 2.2: Install Dependencies**
```bash
npm install
```

**Step 2.3: Configure API Connection**
The frontend is pre-configured to connect to `http://localhost:8080/api`
- Check `src/utils/axiosInstance.js` if you need to change the backend URL

**Step 2.4: Start Development Server**
```bash
npm start
```

✅ Frontend should open automatically at `http://localhost:3000`

## Testing the Application

### Test Account
1. Go to http://localhost:3000
2. Click "Register"
3. Fill in details:
   - Name: Test User
   - Email: test@example.com
   - Password: test123
   - Phone: +1234567890
4. Click Register

### First Medicine Setup
1. After login, click "Add Medicine"
2. Fill in:
   - Medicine Name: Aspirin
   - Dosage: 500mg
   - Reminder Times: 08:00, 14:00, 20:00
   - Start Date: Today's date
3. Click "Add Medicine"

### Verify Scheduler
1. Check backend console for logs like:
   ```
   Scheduler running at: ...
   Reminder created: ...
   ```
2. The scheduler runs every minute at the top of the hour

### Test Notifications
1. When it's the reminder time:
   - Browser should show AlarmPopup
   - Audio alarm should play
   - Check email for notification
   - Check phone for SMS (requires Twilio setup)

## Common Issues & Solutions

### Issue: Connection Refused (Port 8080)
**Solution**: 
- Kill process on port 8080: `lsof -i :8080` then `kill -9 <PID>`
- Or wait a moment and restart

### Issue: MongoDB Connection Error
**Solution**:
- Add your IP to MongoDB Atlas whitelist
- Check username and password are correct
- Verify database name matches

### Issue: Gmail Not Sending Emails
**Solution**:
- Use Gmail App Password, not regular password
- Enable less secure apps in Gmail
- Check spam folder
- Verify email address in `application.properties`

### Issue: Frontend Can't Connect to Backend
**Solution**:
- Ensure backend is running on port 8080
- Check `axiosInstance.js` baseURL
- Check browser console for CORS errors
- Verify firewall isn't blocking port 8080

### Issue: WebSocket Connection Failed
**Solution**:
- Backend must be running
- Check `/ws` endpoint in WebSocketConfig
- Allow WebSocket in firewall
- Check browser WebSocket support

## Production Deployment

### Backend (Heroku Example)
```bash
# Remove port from application.properties
mvn clean package
git push heroku main
```

### Frontend (Vercel Example)
```bash
npm run build
vercel --prod
```

## Monitoring

### Check Backend Health
```bash
curl http://localhost:8080/api/auth/validate
```

### View Logs in Real-time
```bash
# Backend
tail -f backend_logs.txt

# Frontend (browser console)
F12 → Console tab
```

### Database Monitoring
- Mongolia Atlas console → Collections
- Check document counts
- Monitor query performance

## Next Steps

1. ✅ Complete initial setup
2. ✅ Add test medicines
3. ✅ Verify notifications
4. ✅ Test reminder workflow
5. 📊 Explore statistics page
6. 👥 (Optional) Create admin account
7. 🚀 Deploy to production

## Support

If you encounter issues:
1. Check backend logs for errors
2. Check browser console (F12)
3. Review MongoDB Atlas logs
4. Verify all credentials are correct
5. Check firewall settings

## Documentation Links

- [Spring Boot Docs](https://spring.io/projects/spring-boot)
- [React Docs](https://react.dev)
- [MongoDB Atlas Guide](https://docs.atlas.mongodb.com)
- [Twilio Docs](https://www.twilio.com/docs)
- [Gmail API](https://developers.google.com/gmail/api)

---

**Happy Reminding!** 💊⏰
