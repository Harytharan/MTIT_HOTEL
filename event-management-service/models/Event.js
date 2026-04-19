const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  eventName: { type: String, required: true, trim: true },
  eventType: {
    type: String,
    required: true,
    enum: ['Wedding', 'Conference', 'Birthday', 'Corporate', 'Concert']
  },
  venue: { type: String, required: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  capacity: { type: Number, required: true },
  pricePerPerson: { type: Number, required: true },
  isBooked: { type: Boolean, default: false },
  organizerName: { type: String },
  organizerPhone: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', EventSchema);

