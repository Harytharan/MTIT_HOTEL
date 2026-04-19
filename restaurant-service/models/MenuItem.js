const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema({
  itemName: { type: String, required: true, trim: true },
  category: {
    type: String,
    required: true,
    enum: ['Appetizer', 'Main Course', 'Dessert', 'Beverage', 'Salad']
  },
  price: { type: Number, required: true },
  description: { type: String },
  isAvailable: { type: Boolean, default: true },
  preparationTime: { type: Number }, // minutes
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('MenuItem', MenuItemSchema);

