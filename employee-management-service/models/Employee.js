const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
  employeeId: { type: String, required: true, unique: true, trim: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  role: {
    type: String,
    required: true,
    enum: ['Manager', 'Receptionist', 'Chef', 'Housekeeper', 'Security', 'Driver']
  },
  department: { type: String, required: true },
  salary: { type: Number, required: true },
  phone: { type: String },
  email: { type: String },
  hireDate: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model('Employee', EmployeeSchema);

