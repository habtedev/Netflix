const express = require('express');
const router = express.Router();
const { createChapaPayment, saveChapaPayment } = require('../controller/chapaController');
const auth = require('../middleware/authMiddleware');

router.post('/initialize', auth, createChapaPayment);
router.post('/save', auth, saveChapaPayment);

module.exports = router;
