require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');
const roomRoutes = require('./routes/roomRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
 const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/rooms', roomRoutes);
app.use('/api/bookings', bookingRoutes);
app.get('/', (req, res) => {
  res.send('Meeting Room Booking API is running');

});
app.get('/api/db-check', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT DATABASE() AS db');
    res.json({ success: true, database: rows[0].db });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
app.listen(process.env.PORT || 5000, () => {
  console.log(`Server is running on port ${process.env.PORT || 5000}`);
});