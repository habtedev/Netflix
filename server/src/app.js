const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const myListRoutes = require('./routes/mylist');
const settingRoutes = require('./routes/settingRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const chapaRoutes = require('./routes/chapaRoutes');
const paypalRoutes = require('./routes/paypalRoutes');
const telebirrRoutes = require('./routes/telebirrRoutes');

// Initiallize express
const app = express();


// Middlewares
app.use(cors({
  origin: 'http://localhost:5173', // adjust to your frontend port if needed
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(cookieParser());

// Mount authentication routes
app.use('/api/auth', authRoutes);
app.use('/api/mylist', myListRoutes);
app.use('/api/setting', settingRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/chapa', chapaRoutes);
app.use('/api/paypal', paypalRoutes);
app.use('/api/telebirr', telebirrRoutes);


// Health check route
// app.get('/', (req, res) => {
//   res.send('API is running');
// });

module.exports = app;
