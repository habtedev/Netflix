const ChapaPayment = require('../model/ChapaPayment');
const axios = require('axios');

exports.createChapaPayment = async (req, res) => {
  try {
    const { amount, currency, tx_ref, email, first_name, last_name, callback_url } = req.body;
    const response = await axios.post('https://api.chapa.co/v1/transaction/initialize', {
      amount,
      currency: currency || 'ETB',
      tx_ref,
      email,
      first_name,
      last_name,
      callback_url
    }, {
      headers: {
        Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`,
        'Content-Type': 'application/json'
      }
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.saveChapaPayment = async (req, res) => {
  try {
    const userId = req.user.id;
    const { amount, currency, chapaTxRef, chapaPaymentId, status } = req.body;
    const payment = new ChapaPayment({ userId, amount, currency, chapaTxRef, chapaPaymentId, status });
    await payment.save();
    res.json({ message: 'Chapa payment saved', payment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
