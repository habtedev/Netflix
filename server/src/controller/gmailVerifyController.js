const crypto = require('crypto');
const nodemailer = require('nodemailer');
const User = require('../model/authModel');

// Configure your transporter (use real credentials in production)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER, // your gmail address
    pass: process.env.GMAIL_PASS, // your gmail app password
  },
});

// POST /api/auth/send-verification
async function sendVerificationEmail(req, res) {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Generate verification token
    const verifyToken = crypto.randomBytes(32).toString('hex');
    const verifyTokenExpiry = Date.now() + 30 * 60 * 1000; // 30 minutes

    // Save token and expiry to user
    user.verifyEmailToken = verifyToken;
    user.verifyEmailExpires = verifyTokenExpiry;
    await user.save();

    // Send verification email
    const verifyLink = `${req.protocol}://${req.get('host')}/api/auth/verify-email/${verifyToken}`;
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: user.email,
      subject: 'Verify your email',
      html: `<p>Click <a href="${verifyLink}">here</a> to verify your email. This link expires in 30 minutes.</p>`
    });

    res.json({ message: 'Verification email sent', verifyLink });
  } catch (err) {
    res.status(500).json({ message: 'Error sending verification email', error: err.message });
  }
}

// GET /api/auth/verify-email/:token
async function verifyEmail(req, res) {
  const { token } = req.params;
  try {
    const user = await User.findOne({
      verifyEmailToken: token,
      verifyEmailExpires: { $gt: Date.now() },
    });
    if (!user) return res.status(400).json({ message: 'Invalid or expired token' });

    user.verifyEmailToken = undefined;
    user.verifyEmailExpires = undefined;
    user.isVerified = true;
    await user.save();

    res.json({ message: 'Email verified successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error verifying email', error: err.message });
  }
}

module.exports = { sendVerificationEmail, verifyEmail };
