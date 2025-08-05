// routes/pages.js
const express = require('express');
const router = express.Router();
const { getHomePage, getProductsPage, getLabsPage, getLoginPage, getRegisterPage } = require('../controllers/pagesController');
const { protect } = require('../controllers/authController'); // Middleware to protect routes

// Public routes
router.get('/', getHomePage);
router.get('/login', getLoginPage);
router.get('/register', getRegisterPage);

// Protected routes (user must be logged in)
router.get('/products', protect, getProductsPage);
router.get('/labs', protect, getLabsPage);

module.exports = router;
