import{useEffect , useState} from 'react';
import axios from 'axios';
import './App.css';
const API_URL = 'http://localhost:5000/api';
function App() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [date, setDate] = useState('2027-01-10');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    room_id: '',
    title: '',
    organizer_email: '',
    attendees: '1',
    start_time: '',
    end_time: '',
  });
  async function loadData() {
    setLoading(true);
    setError(null);
    try {
      const[r,b] = await Promise.all([
        axios.get(`${API_URL}/rooms`),
        axios.get(`${API_URL}/bookings`, { params: { date } }),
      ]);
      setRooms(r.data);
      setBookings(b.data);
    } catch (err) {
      setError(err.message || 'Error loading data');
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadData();
  }, [date]);
  async function CreateBooking(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await axios.post(`${API_URL}/bookings`, { ...form, start_time: `${date}T${form.start_time}:00Z`, end_time: `${date}T${form.end_time}:00Z` });
      loadData();
      setForm({
        room_id: Number(form.room_id),
        attendees: Number(form.attendees),
        start_time: `${date}T${form.start_time}`,
        end_time: `${date}T${form.end_time}`,
      });
      alert('Booking created successfully');
      loadData();
    } catch (err) {
      setError(err.message || 'Error creating booking');
    } finally {
      setLoading(false);
    }}
    async function cancelBooking(id) {
      if(!window.confirm('Are you sure you want to cancel this booking?')) return;
      try{
        await axios.delete(`${API_URL}/bookings/${id}`);
        loadData();
      } catch (err) {
        setError(err.message || 'Error canceling booking');
      }
    }
    return (
      <main className="container">
        <header>
          <h1>Meeting Room Booking</h1>
          <p>Manage your meeting room and booking </p>
       </header>
       <section className="panel">
        <h2>Meeting Rooms</h2>
        <div className="rooms">
          {rooms.map(room => (
            <article className="room" key={room.id}>
              <h3>{room.name}</h3>
              <p>Capacity: {room.capacity}</p>
              <p>Floor: {room.floor}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="panel">
        <h2>Daily schedule</h2>
        <label>
          Select date:
          <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          <input type="time" value={form.start_time} onChange={e => setForm({...form, start_time: e.target.value})} />
          <input type="time" value={form.end_time} onChange={e => setForm({...form, end_time: e.target.value})} />
        </label>
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && bookings.length === 0 && <p>No bookings for this date</p>}
        {bookings.map(booking => (
          <article className="booking" key={booking.id}>
          
            <strong>{booking.title}</strong>
            <p>Organizer: {booking.organizer_email}</p>
           
            <button onClick={() => cancelBooking(booking.id)}>Cancel</button>
          </article>
        ))}
      </section>
      <section className="panel">
        <h2>Create Booking</h2>
        <form onSubmit={CreateBooking}>
          <label>
            Room:
            <select value={form.room_id} onChange={e => setForm({...form, room_id: e.target.value})}>
              <option value="">Select a room</option>
              {rooms.map(room => (
                <option key={room.id} value={room.id}>{room.name}</option>
              ))}
            </select>
          </label>
          <label>
            Title:
            <input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
          </label>
          <label>
            Organizer Email:
            <input type="email" value={form.organizer_email} onChange={e => setForm({...form, organizer_email: e.target.value})} />   
        </label>
        <label>
          Attendees:
          <input type="number" value={form.attendees} onChange={e => setForm({...form, attendees: e.target.value})} />
        </label>
        <button type="submit">Create Booking</button>
      </form>
    </section>
  </main>
  );
}

export default App;