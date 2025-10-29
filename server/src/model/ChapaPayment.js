const mongoose = require('mongoose');

const ChapaPaymentSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'ETB' },
  status: { type: String, default: 'pending' },
  chapaTxRef: { type: String },
  chapaPaymentId: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ChapaPayment', ChapaPaymentSchema);
