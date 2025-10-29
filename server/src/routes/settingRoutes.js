const express = require('express');
const router = express.Router();
const { getSettings, updateSettings } = require('../controller/settingController');
const { validateSettingUpdate } = require('../utils/settingValidation');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, getSettings);
router.put('/', auth, validateSettingUpdate, updateSettings);

module.exports = router;
