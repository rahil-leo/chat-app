# ChatApp - Authentication System with OTP

A full-stack authentication system with email OTP verification using React frontend and Node.js/Express backend with JWT tokens.

## Features

✅ **User Registration with Email OTP Verification**
- User enters email
- OTP sent via Nodemailer to their Gmail inbox
- User verifies OTP and sets password
- Account created and JWT token returned

✅ **User Login with JWT**
- Email and password authentication
- JWT token for session management
- Token stored in localStorage

✅ **Protected Dashboard**
- User profile view
- Only accessible with valid JWT token
- Logout functionality

## Project Structure

```
chatapp/
├── backend/
│   ├── config/
│   │   ├── db.js (MongoDB connection)
│   │   └── mailer.js (Nodemailer setup)
│   ├── controllers/
│   │   └── authController.js (Auth logic)
│   ├── middleware/
│   │   └── authMiddleware.js (JWT verification)
│   ├── models/
│   │   ├── User.js (User schema)
│   │   └── OTP.js (OTP schema)
│   ├── routes/
│   │   └── authRoutes.js (Auth endpoints)
│   ├── server.js (Main server file)
│   ├── package.json
│   └── .env (Environment variables)
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Signup.js
    │   │   ├── Login.js
    │   │   └── Dashboard.js
    │   ├── styles/
    │   │   ├── Auth.css
    │   │   └── Dashboard.css
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    ├── public/
    │   └── index.html
    └── package.json
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (Local or Atlas Cloud)
- Gmail account with app password (provided: `kpki tevv eggb aset`)

## Backend Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

The `.env` file is already configured with:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chatapp
JWT_SECRET=your_jwt_secret_key_change_this_in_production
GMAIL_EMAIL=rahilleo77@gmail.com
GMAIL_PASSWORD=kpki tevv eggb aset
NODE_ENV=development
```

**Note:** For production, change `JWT_SECRET` to a strong random string.

### 3. MongoDB Setup

**Option A: Local MongoDB**
```bash
# Make sure MongoDB is running
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Replace `MONGODB_URI` with your MongoDB Atlas connection string

### 4. Start Backend Server

```bash
# Development mode (with auto-reload)
npm run dev

# Or production mode
npm start
```

Server will run at: `http://localhost:5000`

## Frontend Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start React App

```bash
npm start
```

App will run at: `http://localhost:3000`

## API Endpoints

### POST `/api/auth/signup`
Send OTP to email for registration
- **Body:** `{ "email": "user@example.com" }`
- **Response:** OTP sent message

### POST `/api/auth/verify-otp`
Verify OTP and create account
- **Body:** `{ "email": "user@example.com", "otp": "123456", "password": "password123" }`
- **Response:** JWT token and user info

### POST `/api/auth/login`
Login with email and password
- **Body:** `{ "email": "user@example.com", "password": "password123" }`
- **Response:** JWT token and user info

### GET `/api/auth/me`
Get current user (Protected)
- **Headers:** `Authorization: Bearer <token>`
- **Response:** User data

## How to Use

### Signup Flow

1. Open `http://localhost:3000`
2. Click "Sign up"
3. Enter your email address
4. Click "Send OTP"
5. Check your email inbox (may take 30 seconds)
6. Enter the 6-digit OTP
7. Create a password
8. Account created! You'll be logged in automatically

### Login Flow

1. Enter email and password
2. Click "Login"
3. You'll be taken to the dashboard

### Dashboard

- View your profile
- Logout button to sign out

## Testing Credentials

For testing, use any email address. OTP will be sent via Gmail to the email you registered.

**Example:**
- Email: `testuser@gmail.com`
- OTP: Check email inbox
- Password: Any password (minimum 6 characters)

## Important Notes

⚠️ **Gmail App Password:**
The Gmail app password `kpki tevv eggb aset` is configured for `rahilleo77@gmail.com`. To use your own email:

1. Enable 2-Step Verification on your Google Account
2. Generate an app password for Gmail
3. Update `GMAIL_EMAIL` and `GMAIL_PASSWORD` in `.env`

## Troubleshooting

**OTP not received?**
- Check spam/junk folder
- Wait 30-60 seconds
- Try resending

**Connection refused error?**
- Make sure backend is running on port 5000
- Check MongoDB connection

**CORS errors?**
- Backend CORS is already enabled for `http://localhost:3000`

## Future Enhancements

- [ ] Refresh tokens
- [ ] Email verification resend limit
- [ ] Password reset functionality
- [ ] User profile editing
- [ ] Two-factor authentication
- [ ] Chat functionality

## License

MIT
