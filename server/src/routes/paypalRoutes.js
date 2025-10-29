const express = require('express');
const router = express.Router();
const { createPaypalOrder, savePaypalPayment, capturePaypalOrder } = require('../controller/paypalController');
const auth = require('../middleware/authMiddleware');

router.post('/order', auth, createPaypalOrder);
router.post('/save', auth, savePaypalPayment);
// Capture route used by frontend after PayPal approval
router.post('/capture/:orderID', capturePaypalOrder);

module.exports = router;
