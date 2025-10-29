const mongoose = require('mongoose');

const PaypalPaymentSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  status: { type: String, default: 'pending' },
  paypalOrderId: { type: String },
  paypalPaymentId: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('PaypalPayment', PaypalPaymentSchema);
