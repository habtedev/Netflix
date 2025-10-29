const mongoose = require('mongoose');

const SettingSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  photoURL: { type: String },
});

module.exports = mongoose.model('Setting', SettingSchema);
