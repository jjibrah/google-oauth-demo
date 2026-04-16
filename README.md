# OAuth Authentication App

A simple web application demonstrating OAuth 2.0 authentication using Google as the identity provider.

## Overview

This project implements a basic authentication system where users can sign in using their Google accounts. Upon successful authentication, users are redirected to a profile page displaying their name and session status.

## Features

- Google OAuth 2.0 integration
- Session management
- User profile display
- Secure logout functionality
- Responsive frontend design

## Technologies Used

- **Backend**: Node.js, Express.js
- **Authentication**: Passport.js with Google OAuth 2.0 strategy
- **Session Management**: express-session
- **Frontend**: HTML, CSS, JavaScript
- **Environment Configuration**: dotenv

## Prerequisites

- Node.js (v14 or higher)
- A Google Cloud Console project with OAuth 2.0 credentials

## Setup Instructions

1. **Clone or download the project**

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Google OAuth credentials**:
   - Go to the [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Enable the Google+ API
   - Create OAuth 2.0 credentials (Client ID and Client Secret)
   - Add your domain to authorized origins (e.g., `http://localhost:3000`)

4. **Create a `.env` file** in the root directory:
   ```
   GOOGLE_CLIENT_ID=your_google_client_id_here
   GOOGLE_CLIENT_SECRET=your_google_client_secret_here
   SESSION_SECRET=your_random_session_secret_here
   ```

5. **Start the server**:
   ```bash
   node app.js
   ```

6. **Open your browser** and navigate to `http://localhost:3000`

## How It Works

1. **Home Page**: Users see a welcome page with a "Continue with Google" button
2. **Authentication**: Clicking the button initiates the OAuth flow with Google
3. **Callback**: After Google authentication, users are redirected back to the app
4. **Profile Page**: Authenticated users see their profile information
5. **Logout**: Users can sign out, which destroys the session

## Project Structure

```
oauth/
├── app.js                 # Main server file
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables (create this)
├── frontend/
│   ├── index.html         # Login page
│   ├── profile.html       # User profile page
│   ├── script.js          # Frontend JavaScript
│   └── style.css          # Styles
└── README.md              # This file
```

## API Endpoints

- `GET /` - Home page
- `GET /auth/google` - Initiate Google OAuth
- `GET /auth/google/callback` - OAuth callback
- `GET /profile` - User profile page (requires authentication)
- `GET /api/user` - Get current user data (JSON)
- `GET /logout` - Sign out

## Security Notes

- Always use HTTPS in production
- Store sensitive credentials securely (not in version control)
- Use strong, random session secrets
- Validate and sanitize all user inputs

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is licensed under the ISC License.