const mongoose = require('mongoose');

const TelebirrPaymentSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'ETB' },
  status: { type: String, default: 'pending' },
  telebirrOrderId: { type: String },
  telebirrPaymentId: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TelebirrPayment', TelebirrPaymentSchema);
