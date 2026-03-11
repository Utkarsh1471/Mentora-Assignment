// app.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const { sequelize } = require('./models');

const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const mentorRoutes = require('./routes/mentorRoutes');
const lessonRoutes = require('./routes/lessonRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const sessionRoutes = require('./routes/sessionRoutes');
const llmRoutes = require('./routes/llmRoutes');

const { authMiddleware } = require('./middleware/authMiddleware');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/students', authMiddleware, studentRoutes);
app.use('/mentors', authMiddleware, mentorRoutes);
app.use('/lessons', authMiddleware, lessonRoutes);
app.use('/bookings', authMiddleware, bookingRoutes);
app.use('/sessions', authMiddleware, sessionRoutes);
app.use('/llm', authMiddleware, llmRoutes);

// Sync database and start server
(async () => {
  try {
    await sequelize.sync({ alter: true });
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
  }
})();
