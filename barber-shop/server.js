// server.js - Complete Full-Stack WOW Barber Shop Booking System

const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Configuration
const BOOKINGS_FILE = path.join(__dirname, 'bookings.json');

// Service catalog
const SERVICES = [
  { id: 1, name: 'Haircut', price: 30, duration: 30 },
  { id: 2, name: 'Facial Hair', price: 30, duration: 15 },
  { id: 3, name: 'Kids Haircut', price: 20, duration: 25 },
  { id: 4, name: 'Care Package', price: 57, duration: 45 }
];

// Barber list
const BARBERS = [
  { id: 1, nameEn: 'Mohammed Ahmad', nameAr: 'محمد احمد' },
  { id: 2, nameEn: 'Ali Khalid', nameAr: 'علي خالد' },
  { id: 3, nameEn: 'Badr Saleh', nameAr: 'بدر صالح' },
  { id: 4, nameEn: 'Adel Mohammed', nameAr: 'عادل محمد' },
  { id: 5, nameEn: 'Belal Naser', nameAr: 'بلال ناصر' }
];

// Utility functions
function readBookings() {
  if (fs.existsSync(BOOKINGS_FILE)) {
    try {
      const data = fs.readFileSync(BOOKINGS_FILE, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      return [];
    }
  }
  return [];
}

function saveBookings(bookings) {
  try {
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
    return true;
  } catch (error) {
    return false;
  }
}

function generateBookingId() {
  return 'BK' + Math.floor(Math.random() * 10000);
}

// API Routes

// Get all services
app.get('/api/services', (req, res) => {
  res.json(SERVICES);
});

// Get all barbers
app.get('/api/barbers', (req, res) => {
  res.json(BARBERS);
});

// Get all bookings
app.get('/api/bookings', (req, res) => {
  const bookings = readBookings();
  res.json(bookings);
});

// Create new booking
app.post('/api/bookings', (req, res) => {
  const { customer, barber, services, dateTime } = req.body;
  
  // Validation
  if (!customer || !customer.name || !customer.phone) {
    return res.status(400).json({ error: 'Customer information is required' });
  }
  
  if (!barber || !barber.id) {
    return res.status(400).json({ error: 'Barber selection is required' });
  }
  
  if (!services || services.length === 0) {
    return res.status(400).json({ error: 'At least one service must be selected' });
  }
  
  if (!dateTime || !dateTime.date || !dateTime.time) {
    return res.status(400).json({ error: 'Date and time are required' });
  }
  
  // Validate opening hours (12 PM to 11:59 PM)
  const timeHour = parseInt(dateTime.time.split(':')[0]);
  if (timeHour < 12 || timeHour > 23) {
    return res.status(400).json({ error: 'Bookings are only available from 12 PM to 11:59 PM' });
  }
  
  // Validate Kids Haircut restriction
  const kidsHaircutId = 3;
  const hasKidsHaircut = services.some(s => s.id === kidsHaircutId);
  if (hasKidsHaircut && services.length > 1) {
    return res.status(400).json({ error: 'Kids Haircut cannot be combined with other services' });
  }
  
  // Validate phone number restriction (only one booking per phone unless kids haircut)
  const bookings = readBookings();
  const existingBooking = bookings.find(b => b.customer.phone === customer.phone);
  if (existingBooking && !hasKidsHaircut) {
    return res.status(400).json({ error: 'Only one booking per phone number allowed (except for Kids Haircut)' });
  }
  
  // Validate date (no past dates, max 2 months ahead)
  const bookingDate = new Date(dateTime.date);
  const today = new Date();
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 2);
  
  if (bookingDate < today) {
    return res.status(400).json({ error: 'Cannot book in the past' });
  }
  
  if (bookingDate > maxDate) {
    return res.status(400).json({ error: 'Cannot book more than 2 months ahead' });
  }
  
  // Calculate totals
  const totalPrice = services.reduce((sum, service) => sum + service.price, 0);
  const totalDuration = services.reduce((sum, service) => sum + service.duration, 0);
  
  // Find the selected barber with both language versions
  const selectedBarber = BARBERS.find(b => b.id === barber.id);
  
  // Create booking
  const booking = {
    id: generateBookingId(),
    customer,
    barber: {
      id: selectedBarber.id,
      nameEn: selectedBarber.nameEn,
      nameAr: selectedBarber.nameAr
    },
    services,
    dateTime,
    totals: { totalPrice, totalDuration },
    status: 'Confirmed',
    createdAt: new Date().toISOString()
  };
  
  // Save booking
  bookings.push(booking);
  const saved = saveBookings(bookings);
  
  if (saved) {
    res.status(201).json(booking);
  } else {
    res.status(500).json({ error: 'Failed to save booking' });
  }
});

// Delete booking
app.delete('/api/bookings/:id', (req, res) => {
  const { id } = req.params;
  let bookings = readBookings();
  const initialLength = bookings.length;
  
  bookings = bookings.filter(booking => booking.id !== id);
  
  if (bookings.length < initialLength) {
    saveBookings(bookings);
    res.json({ message: 'Booking deleted successfully' });
  } else {
    res.status(404).json({ error: 'Booking not found' });
  }
});

// Serve HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🪒 WOW Barber Shop Booking System running on http://localhost:${PORT}`);
  console.log(`📱 Mobile access: http://192.168.100.223:${PORT}`);
  console.log(`📁 Bookings will be saved to: ${BOOKINGS_FILE}`);
  
  // Create public directory if it doesn't exist
  const publicDir = path.join(__dirname, 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
    console.log('✓ Created public directory');
  }
});