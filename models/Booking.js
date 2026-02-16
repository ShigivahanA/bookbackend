const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
    name: { type: String, required: true },
    eventDate: { type: Date, required: true, unique: true }, // Ideally prevent double booking on same day
    contactNumber: { type: String, required: true },
    eventType: { type: String, required: true },
    notes: { type: String },
    muhurthamType: { type: String, enum: ['Valarpirai', 'Theipirai', null], default: null },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Booking', BookingSchema);
