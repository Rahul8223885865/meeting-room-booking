MeetingRoom Booking System 

A full-stack web application to manage meeting and schedule and bookings.


 TECH-STACK

 1) Frontend: React.js , Vite ,Axios.
 2) Backend: Node>js,Express.js
 3) Database: MySql
 4) AI Testing :Postman

 FEATURE

 1) view available meeting rooms .
 2) view daily booking schedules.
 3) create meeting rooms
 4) cancel existing bookings.
 5) check room availablity.
 6) prevent overlapping bookings
 7) validate booking duration and time slots.


 PREREQUISITES

 Node.js,
 MySql 8+,
 NPM.

 Installation and setup
 git clone<>
 cd meeting-room-booking

 Backend setup 
 -cd backend
 -npm install

 Frontend setup
 -cd frontend
 -npm install
 -npm run dev


 API ENDPOINTS

 -GET            -api/rooms              -get all rooms
 -GET            -/api/rooms/:id         -get all detail
 -POST           -/api/rooms             -create a room
 -PUT            -/api/rooms/:id         -update a room
 -DELETE         -/api/rooms/:id         -delete a room
 -GET            -/api/bookings          -get bookings 
 -POST           -/api/bookings          -create a bookings
 -PUT            -/api/bookings/:id      -update a bookings 
 - DELETE        -/api/bookings/:id      -delete a bookings



DATABASE

1) booking timestamps are stores in MySQL DATATIME column.
2) the application uses a local MySQL database
3) the current implementation  is a basic version;additional validation ,availabilitysearch and concurrency handling may require further improeents


FUTURE IMPROVEMENTS

1)Advnace room availability search
2)complete booking validation 
3)improved concurrency handeling
4)automated backend and frontend tests.
5) Enhanced user experience and accessibility 

 I Rahul singh confirm that i completed this assignment by myself,withing the time box,without using AI Assistance or AI code generation of any kind and without help for many other people ,any external sources i used are listed above.  date-16-12-2026.
 
