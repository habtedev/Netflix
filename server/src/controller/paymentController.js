const Payment = require('../model/Payment');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.createPaymentIntent = async (req, res) => {
  try {
    const { amount, currency } = req.body;
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: currency || 'usd',
    });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.savePayment = async (req, res) => {
  try {
    const userId = req.user.id;
    const { amount, currency, stripePaymentId, status } = req.body;
    const payment = new Payment({ userId, amount, currency, stripePaymentId, status });
    await payment.save();
    res.json({ message: 'Payment saved', payment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
