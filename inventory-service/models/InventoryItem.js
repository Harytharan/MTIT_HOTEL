const mongoose = require('mongoose');

const InventoryItemSchema = new mongoose.Schema({
  itemName: { type: String, required: true, trim: true },
  category: {
    type: String,
    required: true,
    enum: ['Food', 'Beverage', 'Cleaning', 'Linen', 'Maintenance', 'Electronics']
  },
  quantity: { type: Number, required: true },
  unit: { type: String, required: true },
  minimumStock: { type: Number, required: true },
  supplier: { type: String },
  pricePerUnit: { type: Number },
  lastRestocked: { type: Date, default: Date.now }
});

module.exports = mongoose.model('InventoryItem', InventoryItemSchema);

