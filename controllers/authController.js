// controllers/authController.js
const User = require('../models/User');

// @desc    Register a new user
// @route   POST /auth/register
// @access  Public
exports.register = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        // Check if user already exists
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).render('register', { error: 'User already exists' });
        }

        // Create user
        user = await User.create({
            username,
            email,
            password
        });

        // Create session
        req.session.user = {
            id: user._id,
            username: user.username
        };

        res.redirect('/');

    } catch (error) {
        console.error(error);
        res.status(500).render('register', { error: 'Server error' });
    }
};

// @desc    Login user
// @route   POST /auth/login
// @access  Public
exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Check for user
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).render('login', { error: 'Invalid credentials' });
        }

        // Check if password matches
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).render('login', { error: 'Invalid credentials' });
        }
        
        // Create session
        req.session.user = {
            id: user._id,
            username: user.username
        };

        res.redirect('/');

    } catch (error) {
        console.error(error);
        res.status(500).render('login', { error: 'Server error' });
    }
};

// @desc    Logout user
// @route   GET /auth/logout
// @access  Private
exports.logout = (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.redirect('/');
        }
        res.clearCookie('connect.sid');
        res.redirect('/');
    });
};


// @desc    Protect routes middleware
exports.protect = (req, res, next) => {
    if (req.session.user) {
        next();
    } else {
        res.redirect('/login');
    }
};
