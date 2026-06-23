const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const dishRoutes = require('./routes/dishRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Inject io into req
app.use((req, res, next) => {
  try {
    const socket = require('./sockets');
    req.io = socket.getIo();
  } catch (err) {
    // Socket not initialized yet (e.g. during seeding/tests)
  }
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/dishes', dishRoutes);

// Detailed error handler for tracking issues
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || 'Server Error' });
});

module.exports = app;
