const mongoose = require('mongoose');

function formatTransportId(vehicleId, fallback) {
  const digits = String(vehicleId || '').replace(/\D/g, '');
  if (digits) return `T${digits.padStart(4, '0')}`;

  const fallbackDigits = String(fallback || '').replace(/\D/g, '').slice(-4);
  if (fallbackDigits) return `T${fallbackDigits.padStart(4, '0')}`;

  return 'T0000';
}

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

VehicleSchema.set('toJSON', {
  transform: (_doc, ret) => {
    ret._id = formatTransportId(ret.vehicleId, ret._id);
    return ret;
  }
});

module.exports = mongoose.model('Vehicle', VehicleSchema);

