// app.js
const express = require('express');
const hbs = require('hbs');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// --- Database Connection ---
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/cybersecurityDB')
    .then(() => console.log('MongoDB connected successfully.'))
    .catch(err => console.error('MongoDB connection error:', err));

// --- Middleware ---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// --- Session Configuration ---
app.use(session({
    secret: process.env.SESSION_SECRET || 'a-very-secret-key',
    resave: false,
    saveUninitialized: true,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI || 'mongodb://localhost:27017/cybersecurityDB' }),
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
}));

// --- View Engine Setup (HBS) ---
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
hbs.registerPartials(path.join(__dirname, 'views/partials'));

// --- Global variables for views ---
app.use((req, res, next) => {
    res.locals.user = req.session.user;
    next();
});


// --- Routes ---
const pagesRouter = require('./routes/pages');
const authRouter = require('./routes/auth');

app.use('/', pagesRouter);
app.use('/auth', authRouter);

// --- Server Listening ---
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});