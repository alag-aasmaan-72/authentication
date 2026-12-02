# Authentication

A full-stack authentication app built with React, Express, and MongoDB. It includes account registration, login, email verification, and password recovery using one-time passwords sent by email.

## Live Demo

Try the application here: **[Authentication – Live Demo](https://authentication-frontend-0fep.onrender.com/)**

Feel free to create an account and test the authentication flow.

## Features

- Create an account and sign in with an email and password
- Password hashing with bcrypt
- JWT-based authentication stored in an HTTP-only cookie
- Protected routes for authenticated actions
- Email verification with a six-digit OTP
- Forgot-password flow with an OTP and password reset
- Logout and cookie clearing
- React notifications for success and error messages

## Tech stack

**Frontend**
- React
- Vite
- React Router
- Axios
- Tailwind CSS
- React Toastify

**Backend**
- Node.js
- Express
- MongoDB and Mongoose
- JSON Web Token (JWT)
- bcrypt
- Nodemailer

## Project structure

```text
authentication/
├── Client/
│   ├── src/
│   │   ├── context/
│   │   ├── pages/
│   │   └── ...
│   └── package.json
└── server/
    ├── CONFIG/
    ├── controller/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── server.js
    └── package.json
```

## Run locally

You will need Node.js, npm, and a MongoDB database.

### 1. Clone the repository

```bash
git clone https://github.com/alag-aasmaan-72/authentication.git
cd authentication
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
url=mongodb://127.0.0.1:27017
JWT_SECRET=replace_with_a_long_random_secret
```

The database connection in `server/CONFIG/mongodb.js` appends `/pro` to the MongoDB URL, so the example connects to the `pro` database.

Configure the SMTP transporter in `server/CONFIG/nodemailer.js` with your own Brevo SMTP credentials. Keep credentials in environment variables; do not commit API keys, SMTP passwords, database credentials, or JWT secrets.

Start the backend:

```bash
npm run server
```

The server listens on port `4000`.

### 3. Set up the frontend

Open another terminal:

```bash
cd Client
npm install
```

Create a `.env` file inside `Client`:

```env
VITE_bACKEND_URL=http://localhost:4000
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Authentication endpoints

All routes are mounted under `/api/auth`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/register` | Create a user account |
| POST | `/login` | Sign in |
| POST | `/logout` | Clear the authentication cookie |
| POST | `/send-verify-otp` | Send an email verification OTP |
| POST | `/verify-account` | Verify an email using the OTP |
| GET | `/is-auth` | Check the current authentication state |
| POST | `/send-reset-otp` | Send a password-reset OTP |
| POST | `/reset-password` | Set a new password using the OTP |

The verification and authentication-check routes use the authentication middleware.

## Deployment notes

When deploying the frontend and backend separately:

- Set the backend environment variables in your hosting provider's dashboard.
- Set the frontend `VITE_bACKEND_URL` to the deployed backend URL.
- Add the deployed frontend origin to the backend CORS allowlist.
- Use HTTPS in production. The authentication cookie is configured with `secure: true` and `sameSite: 'none'`.
- Configure your SMTP provider with valid credentials and an authorized sender address.
- Never put private credentials in frontend environment variables. Vite exposes variables prefixed with `VITE_` to browser code.

## Notes

This project is a learning-focused implementation of common authentication flows. Before using it in a production application, review rate limiting for OTP endpoints, OTP attempt limits, input validation, consistent error/status codes, and email-delivery failure handling.

## License

No license has been specified for this repository yet.
