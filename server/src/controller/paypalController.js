const PaypalPayment = require('../model/PaypalPayment');
const axios = require('axios');

exports.createPaypalOrder = async (req, res) => {
  try {
    const { amount, currency } = req.body;
    // Get access token from PayPal
    const basicAuth = Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_SECRET}`).toString('base64');
    const tokenRes = await axios.post('https://api-m.sandbox.paypal.com/v1/oauth2/token', 'grant_type=client_credentials', {
      headers: {
        Authorization: `Basic ${basicAuth}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    const accessToken = tokenRes.data.access_token;
    // Create order
    const orderRes = await axios.post('https://api-m.sandbox.paypal.com/v2/checkout/orders', {
      intent: 'CAPTURE',
      purchase_units: [{ amount: { currency_code: currency || 'USD', value: amount } }]
    }, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });
    res.json(orderRes.data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.savePaypalPayment = async (req, res) => {
  try {
    const userId = req.user.id;
    const { amount, currency, paypalOrderId, paypalPaymentId, status } = req.body;
    const payment = new PaypalPayment({ userId, amount, currency, paypalOrderId, paypalPaymentId, status });
    await payment.save();
    res.json({ message: 'PayPal payment saved', payment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.capturePaypalOrder = async (req, res) => {
  try {
    const { orderID } = req.params;
    const basicAuth = Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_SECRET}`).toString('base64');
    // Get access token
    const tokenRes = await axios.post('https://api-m.sandbox.paypal.com/v1/oauth2/token', 'grant_type=client_credentials', {
      headers: {
        Authorization: `Basic ${basicAuth}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    const accessToken = tokenRes.data.access_token;

    // Capture order
    const captureRes = await axios.post(`https://api-m.sandbox.paypal.com/v2/checkout/orders/${orderID}/capture`, {}, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    res.json(captureRes.data);
  } catch (err) {
    console.error('PayPal capture error:', err?.response?.data || err.message);
    res.status(500).json({ message: err.message, details: err?.response?.data });
  }
};
