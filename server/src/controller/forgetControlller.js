
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const User = require('../model/authModel');
const { validateForgot } = require('../utils/validateAuth');

// Configure nodemailer transporter (reuse from gmailVerifyController)
const transporter = nodemailer.createTransport({
	service: 'gmail',
	auth: {
		user: process.env.GMAIL_USER,
		pass: process.env.GMAIL_PASS,
	},
});


// POST /api/auth/forgot-password
async function forgotPassword(req, res) {
	const { error } = validateForgot(req.body);
	if (error) return res.status(400).json({ message: error.details[0].message });
	const { email } = req.body;
	try {
		const user = await User.findOne({ email });
		if (!user) return res.status(404).json({ message: 'User not found' });

		// Generate secure token
		const resetToken = crypto.randomBytes(32).toString('hex');
		const resetTokenExpiry = Date.now() + 30 * 60 * 1000; // 30 minutes

		// Save token and expiry to user
		user.resetPasswordToken = resetToken;
		user.resetPasswordExpires = resetTokenExpiry;
		await user.save();

		// Send reset email
		const resetLink = `${req.protocol}://${req.get('host')}/reset-password/${resetToken}`;
		await transporter.sendMail({
		  from: process.env.GMAIL_USER,
		  to: user.email,
		  subject: 'Reset your Netflix Clone password',
		  html: `<p>Click <a href="${resetLink}">here</a> to reset your password. This link expires in 30 minutes.</p>`
		});

		res.json({ message: 'Password reset link sent to email', resetLink });
	} catch (err) {
		res.status(500).json({ message: 'Error processing request', error: err.message });
	}
}

// POST /api/auth/reset-password/:token
async function resetPassword(req, res) {
	const { token } = req.params;
	const { password } = req.body;
	try {
		const user = await User.findOne({
			resetPasswordToken: token,
			resetPasswordExpires: { $gt: Date.now() },
		});
		if (!user) return res.status(400).json({ message: 'Invalid or expired token' });

		// Hash new password using crypto
		const salt = crypto.randomBytes(16).toString('hex');
		crypto.scrypt(password, salt, 64, (err, derivedKey) => {
			if (err) return res.status(500).json({ message: 'Error hashing password' });
			user.password = salt + ':' + derivedKey.toString('hex');
			user.resetPasswordToken = undefined;
			user.resetPasswordExpires = undefined;
			user.save()
				.then(() => res.json({ message: 'Password reset successful' }))
				.catch(e => res.status(500).json({ message: 'Error saving new password', error: e.message }));
		});
	} catch (err) {
		res.status(500).json({ message: 'Error processing request', error: err.message });
	}
}

module.exports = { forgotPassword, resetPassword };
