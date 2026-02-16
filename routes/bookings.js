const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// GET all bookings
router.get('/', async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ eventDate: 1 });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST creates a new booking
router.post('/', async (req, res) => {
    const booking = new Booking({
        name: req.body.name,
        eventDate: req.body.eventDate,
        contactNumber: req.body.contactNumber,
        eventType: req.body.eventType,
        notes: req.body.notes,
        muhurthamType: req.body.muhurthamType,
    });

    try {
        const newBooking = await booking.save();
        res.status(201).json(newBooking);
    } catch (err) {
        if (err.code === 11000) { // Duplicate key error
            return res.status(409).json({ message: 'Date already booked' });
        }
        res.status(400).json({ message: err.message });
    }
});

// PUT updates a booking
router.put('/:id', async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });

        if (req.body.name) booking.name = req.body.name;
        if (req.body.eventDate) booking.eventDate = req.body.eventDate;
        if (req.body.contactNumber) booking.contactNumber = req.body.contactNumber;
        if (req.body.eventType) booking.eventType = req.body.eventType;
        if (req.body.notes !== undefined) booking.notes = req.body.notes;
        if (req.body.muhurthamType !== undefined) booking.muhurthamType = req.body.muhurthamType;

        const updatedBooking = await booking.save();
        res.json(updatedBooking);
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({ message: 'Date already booked' });
        }
        res.status(400).json({ message: err.message });
    }
});

// DELETE a booking
router.delete('/:id', async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });

        await booking.deleteOne();
        res.json({ message: 'Deleted Booking' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
