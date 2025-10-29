const express = require('express');
const router = express.Router();
const { createPaymentIntent, savePayment } = require('../controller/paymentController');
const auth = require('../middleware/authMiddleware');

router.post('/intent', auth, createPaymentIntent);
router.post('/save', auth, savePayment);

module.exports = router;
