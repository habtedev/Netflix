const TelebirrPayment = require('../model/TelebirrPayment');
// NOTE: Telebirr API integration details may vary; this is a placeholder for demonstration.
const axios = require('axios');

exports.createTelebirrOrder = async (req, res) => {
  try {
    const { amount, currency, phone, callback_url } = req.body;
    // Replace with actual Telebirr API endpoint and required parameters
    const response = await axios.post('https://api.telebirr.com/payment/initiate', {
      amount,
      currency: currency || 'ETB',
      phone,
      callback_url
    }, {
      headers: {
        Authorization: `Bearer ${process.env.TELEBIRR_SECRET_KEY}`,
        'Content-Type': 'application/json'
      }
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.saveTelebirrPayment = async (req, res) => {
  try {
    const userId = req.user.id;
    const { amount, currency, telebirrOrderId, telebirrPaymentId, status } = req.body;
    const payment = new TelebirrPayment({ userId, amount, currency, telebirrOrderId, telebirrPaymentId, status });
    await payment.save();
    res.json({ message: 'Telebirr payment saved', payment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
