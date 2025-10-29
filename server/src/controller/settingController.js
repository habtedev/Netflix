const Setting = require('../model/Setting');
const User = require('../model/authModel');
const bcrypt = require('bcrypt');

// Get user settings
exports.getSettings = async (req, res) => {
  try {
    const userId = req.user.id;
    const settings = await Setting.findOne({ userId });
    if (!settings) return res.status(404).json({ message: 'Settings not found' });
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update user settings
exports.updateSettings = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, oldPassword, password, photoURL } = req.body;
    const settings = await Setting.findOne({ userId });
    if (!settings) return res.status(404).json({ message: 'Settings not found' });

    // Validate old password
    const valid = await bcrypt.compare(oldPassword, settings.password);
    if (!valid) return res.status(400).json({ message: 'Old password is not correct' });

    // Update fields in Setting
    settings.name = name || settings.name;
    if (password) settings.password = await bcrypt.hash(password, 10);
    if (photoURL) settings.photoURL = photoURL;
    await settings.save();

    // Update fields in User (auth)
    const user = await User.findById(userId);
    if (user) {
      user.name = name || user.name;
      if (password) user.password = settings.password;
      if (photoURL) user.photoURL = photoURL;
      await user.save();
    }

    res.json({ message: 'Settings updated', settings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
