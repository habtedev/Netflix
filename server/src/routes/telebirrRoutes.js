const express = require('express');
const router = express.Router();
const { createTelebirrOrder, saveTelebirrPayment } = require('../controller/telebirrController');
const auth = require('../middleware/authMiddleware');

router.post('/order', auth, createTelebirrOrder);
router.post('/save', auth, saveTelebirrPayment);

module.exports = router;
