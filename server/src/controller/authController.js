// Check if email exists (for registration step 1)
async function checkEmailExists(req, res) {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'Email is required' });
    const user = await User.findOne({ email });
    res.json({ exists: !!user });
  } catch (err) {
    res.status(500).json({ message: 'Error checking email', error: err.message });
  }
}
const bcrypt = require('bcrypt');
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const validateAuth = require('../utils/validateAuth');
const jwtUtils = require('../utils/jwt');
const User = require('../model/authModel');

// Configure nodemailer transporter for Gmail (ensure GMAIL_USER and GMAIL_PASS set in env)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

// Registration handler
async function register(req, res) {
  try {
    const { error } = validateAuth(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    //Destruct user informations
    const { email, password, name } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists.' });

    //Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = new User({ email, password: hashedPassword, name });
    await user.save();

    // Generate email verification token and send verification email
    try {
      const verifyToken = crypto.randomBytes(32).toString('hex');
      const verifyTokenExpiry = Date.now() + 30 * 60 * 1000; // 30 minutes
      user.verifyEmailToken = verifyToken;
      user.verifyEmailExpires = verifyTokenExpiry;
      user.isVerified = false;
      await user.save();

      const verifyLink = `${req.protocol}://${req.get('host')}/api/auth/verify-email/${verifyToken}`;
      await transporter.sendMail({
        from: process.env.GMAIL_USER,
        to: user.email,
        subject: 'Please verify your email',
        html: `<p>Welcome ${user.name || ''},</p>
               <p>Please verify your email by clicking the link below (expires in 30 minutes):</p>
               <p><a href="${verifyLink}">Verify email</a></p>`
      });
    } catch (mailErr) {
      console.error('Error sending verification email:', mailErr);
      // Don't fail the whole registration if email sending fails
    }

    //Generate Token
    const accessToken = jwtUtils.generateAccessToken({ id: user._id });
    const refreshToken = jwtUtils.generateRefreshToken({ id: user._id });
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV,
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
    res.status(201).json({mmeassage:"Register sucessfull", accessToken });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
}

// Login handler
async function login(req, res) {
  try {
    const { error } = validateAuth(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    //Destruct user Informations
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials.' });

     //check  password
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: 'Invalid credentials.' });

    //generate tokens
    const accessToken = jwtUtils.generateAccessToken({ id: user._id });
    const refreshToken = jwtUtils.generateRefreshToken({ id: user._id });
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV,
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
  res.json({ accessToken, user: { _id: user._id, email: user.email, name: user.name } });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
}

// Refresh token handler
function refresh(req, res) {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) return res.status(401).json({ message: 'No refresh token provided.' });
  try {
    const payload = jwtUtils.verifyRefreshToken(refreshToken);
    const accessToken = jwtUtils.generateAccessToken({ id: payload.id });
    res.json({ accessToken });
  } catch (err) {
    res.status(401).json({ message: 'Invalid refresh token.' });
  }
}

// Profile handler
function profile(req, res) {
  res.json({ message: 'Protected profile route', user: req.user });
}

module.exports = {
  register,
  login,
  refresh,
  profile,
  checkEmailExists,
};
