const router = require('express').Router();
const db = require('../db');
router.get ('/', async (req, res) => {                       
    try {
        const{date,roomId} = req.query;
        if(!date )
     {return res.status(400).json({ success: false, message: 'Date is required' });}
     let sql = 'SELECT * FROM bookings WHERE DATE(start_time) = ? AND status = "confirmed"';
     let params = [date];
     if(roomId){
         sql += ' AND room_id = ?';
         params.push(roomId);
     }
     const [rooms] = await db.query(sql, params);
     res.json(rooms);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});  

        router.post('/', async (req, res) => {
    const { room_id, title,organizer_email, start_time, end_time,attendees } = req.body;
const[rooms] = await db.query('SELECT * FROM rooms WHERE id = ?', [room_id]);
    if (!rooms.length) {return res.status(404).json({ success: false, message: 'Room not found' });}
    if(attendees > rooms[0].capacity) {return res.status(400).json({ success: false, message: 'Number of attendees exceeds room capacity' });}
     if(new Date(start_time) >= new Date(end_time)) {return res.status(400).json({ success: false, message: 'End time must be after start time' });}
    const[conflicts] = await db.query(
      'SELECT * FROM bookings WHERE room_id = ? AND ((start_time < ? AND end_time > ?) OR (start_time < ? AND end_time > ?) OR (start_time >= ? AND end_time <= ?))',
      [room_id, end_time, end_time, start_time, start_time, start_time, end_time]
    );
    const startUTC = new Date(start_time);
    const endUTC = new Date(end_time);
    if(startUTC.getUTCHours() < 8 || endUTC.getUTCHours() > 20 ||(endUTC.getUTCHours() === 20 && endUTC.getUTCMinutes() > 0 || endUTC.getUTCSeconds() > 0 || startUTC.toISOString().slice(0, 10) !== endUTC.toISOString().slice(0, 10))) {
      return res.status(400).json({ success: false, message: 'Booking is only allowed between 8 AM and 8 PM' });
    }
    const duration = (endUTC - startUTC) / (1000 * 60); // duration in minutes
    if(duration < 15 || duration > 240) {
      return res.status(400).json({ success: false, message: 'Booking duration must be between 15 minutes and 4 hours' });
    }

    if(![0,15,30,45].includes(startUTC.getUTCMinutes()) || ![0,15,30,45].includes(endUTC.getUTCMinutes())) {
      return res.status(400).json({ success: false, message: 'Bookings must start and end at 15-minute intervals' });
    }

    if(endUTC <=startUTC) {
      return res.status(400).json({ success: false, message: 'End time must be after start time' });
    }
    if (conflicts.length) return res.status(400).json({ success: false, message: 'room already booked for the selected time slot' });
    const[count] = await db.query("SELECT COUNT(*) AS total FROM bookings WHERE organizer_email = ? AND DATE(start_time) = DATE(?) AND status = 'confirmed'", [organizer_email, start_time]);
    if (count[0].total >= 3) {
      return res.status(409).json({ success: false, message: 'You have already confirmed 3 bookings for the selected date' });
    }
    // Proceed with booking creation
const mysqlStart = start_time.replace('T', ' ').replace('Z', '');
const mysqlEnd = end_time.replace('T', ' ').replace('Z', '');
  const[result] = await db.query(
    'INSERT INTO bookings (room_id, tittle, organizer_email, start_time, end_time, attendees) VALUES (?, ?, ?, ?, ?, ?)',
    [room_id, title, organizer_email, mysqlStart, mysqlEnd, attendees]
  );
  res.json({ success: true, id: result.insertId });
  });

  router.put('/:id', async (req, res) => {router.get
    try {
      const { room_id, tittle, organizer_email, start_time, end_time, attendees } = req.body;
      const [result] = await db.query(`UPDATE bookings SET tittle = ?, organizer_email = ?, start_time = ?, end_time = ?, attendees = ? WHERE id = ? AND room_id = ?`, [tittle, organizer_email, start_time, end_time, attendees, req.params.id, room_id]);
      res.json({ success: result.affectedRows > 0 });
      } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  });

  router.delete('/:id', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT start_time,status FROM bookings WHERE id = ?', [req.params.id]);
        if(!rows.length) {return res.status(404).json({ success: false, message: 'Booking not found' });}

        if(rows[0].status === 'cancelled') {
          return res.status(400).json({ success: false, message: 'Booking is already cancelled' });
        }
        if(new Date(rows[0].start_time) <= new Date()) {
          return res.status(400).json({ success: false, message: 'Cannot cancel a booking that has already started or passed' });
        }
      const [result] = await db.query("UPDATE bookings SET status ='cancelled' WHERE id = ?", [req.params.id]);
      res.json({ success: result.affectedRows > 0 });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  });


module.exports = router;