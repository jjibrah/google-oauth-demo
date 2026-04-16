require('dotenv').config();
const express = require('express');
const session = require('express-session');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const path = require('path');

const app = express();

// ===== SESSION SETUP =====
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

// ===== PASSPORT SETUP =====
app.use(passport.initialize());
app.use(passport.session());

// Serialize user (store in session)
passport.serializeUser((user, done) => {
  done(null, user);
});

// Deserialize user
passport.deserializeUser((user, done) => {
  done(null, user);
});

// ===== GOOGLE STRATEGY =====
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
  },
  (accessToken, refreshToken, profile, done) => {
    return done(null, profile);
  }
));

// ===== SERVE FRONTEND =====
app.use(express.static(path.join(__dirname, 'frontend')));

// ===== ROUTES =====

// Home → index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// Start Google OAuth
app.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

// Callback
app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    res.redirect('/profile');
  }
);

// Profile page → profile.html
app.get('/profile', (req, res) => {
  if (!req.user) return res.redirect('/');
  res.sendFile(path.join(__dirname, 'frontend', 'profile.html'));
});

// API to get logged-in user
app.get('/api/user', (req, res) => {
  if (!req.user) return res.json({ user: null });

  res.json({
    name: req.user.displayName,
    email: req.user.emails?.[0]?.value
  });
});

// Logout
app.get('/logout', (req, res) => {
  req.logout(() => {
    res.redirect('/');
  });
});

// ===== START SERVER =====
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});