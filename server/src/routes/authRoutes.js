// routes/authRoutes.js
const express = require('express');

const authController = require('../controller/authController');
const forgetController = require('../controller/forgetControlller');
const gmailVerifyController = require('../controller/gmailVerifyController');

const router = express.Router();

// Check if email exists (for registration step 1)
router.post('/check-email', authController.checkEmailExists);

// Auth routes
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/refresh', authController.refresh);
router.get('/profile', authController.profile);
router.post('/reset-password/:token', forgetController.resetPassword);

// Forgot password
router.post('/forgot-password', forgetController.forgotPassword);

// Gmail verification
router.post('/send-verification', gmailVerifyController.sendVerificationEmail);
router.get('/verify-email/:token', gmailVerifyController.verifyEmail);

module.exports = router;
