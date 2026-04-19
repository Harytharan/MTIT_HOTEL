const mongoose = require('mongoose');

const VehicleSchema = new mongoose.Schema({
  vehicleId: { type: String, required: true, unique: true, trim: true },
  type: {
    type: String,
    required: true,
    enum: ['Sedan', 'Van', 'Bus', 'Limousine', 'SUV']
  },
  plateNumber: { type: String, required: true, unique: true, trim: true },
  capacity: { type: Number, required: true },
  driverName: { type: String, required: true },
  driverPhone: { type: String },
  status: {
    type: String,
    enum: ['Available', 'On Trip', 'Maintenance'],
    default: 'Available'
  },
  pricePerKm: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Vehicle', VehicleSchema);

