const express = require('express');
const InventoryItem = require('../models/InventoryItem');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Inventory
 *   description: Inventory items management
 */

/**
 * @swagger
 * /inventory:
 *   get:
 *     summary: Get all inventory items
 *     tags: [Inventory]
 *     responses:
 *       200:
 *         description: Inventory list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/InventoryItem'
 *             example:
 *               - _id: "60f9f2d5e1d3f23f9c0a0201"
 *                 itemName: "Dish Soap"
 *                 category: "Cleaning"
 *                 quantity: 5
 *                 unit: "liters"
 *                 minimumStock: 10
 *                 supplier: "CleanCo"
 *                 pricePerUnit: 1.2
 *                 lastRestocked: "2026-03-30T00:00:00.000Z"
 *               - _id: "60f9f2d5e1d3f23f9c0a0202"
 *                 itemName: "Bottled Water"
 *                 category: "Beverage"
 *                 quantity: 40
 *                 unit: "pieces"
 *                 minimumStock: 15
 *                 supplier: "WaterWorks"
 *                 pricePerUnit: 0.8
 *                 lastRestocked: "2026-03-29T00:00:00.000Z"
 */
router.get('/', async (req, res) => {
  try {
    const items = await InventoryItem.find();
    return res.status(200).json(items);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

/**
 * @swagger
 * /inventory/low-stock:
 *   get:
 *     summary: Get low stock items (quantity <= minimumStock)
 *     tags: [Inventory]
 *     responses:
 *       200:
 *         description: Low stock items list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/InventoryItem'
 *             example:
 *               - _id: "60f9f2d5e1d3f23f9c0a0201"
 *                 itemName: "Dish Soap"
 *                 category: "Cleaning"
 *                 quantity: 5
 *                 unit: "liters"
 *                 minimumStock: 10
 *                 supplier: "CleanCo"
 *                 lastRestocked: "2026-03-30T00:00:00.000Z"
 */
router.get('/low-stock', async (req, res) => {
  try {
    const items = await InventoryItem.find({
      $expr: { $lte: ['$quantity', '$minimumStock'] }
    }).sort({ quantity: 1 });
    return res.status(200).json(items);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

/**
 * @swagger
 * /inventory/{id}:
 *   get:
 *     summary: Get an inventory item by ID
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Inventory item found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/InventoryItem'
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0201"
 *               itemName: "Dish Soap"
 *               category: "Cleaning"
 *               quantity: 5
 *               unit: "liters"
 *               minimumStock: 10
 *               supplier: "CleanCo"
 *               pricePerUnit: 1.2
 *               lastRestocked: "2026-03-30T00:00:00.000Z"
 *       404:
 *         description: Inventory item not found
 *       400:
 *         description: Invalid ID
 */
router.get('/:id', async (req, res) => {
  try {
    const item = await InventoryItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Inventory item not found' });
    return res.status(200).json(item);
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Invalid inventory item id' });
  }
});

/**
 * @swagger
 * /inventory:
 *   post:
 *     summary: Create a new inventory item
 *     tags: [Inventory]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/InventoryItem'
 *           example:
 *             itemName: "Sugar"
 *             category: "Food"
 *             quantity: 50
 *             unit: "kg"
 *             minimumStock: 20
 *             supplier: "Sweet Supply"
 *             pricePerUnit: 2.5
 *     responses:
 *       201:
 *         description: Inventory item created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/InventoryItem'
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0203"
 *               itemName: "Tomato Paste"
 *               category: "Food"
 *               quantity: 25
 *               unit: "kg"
 *               minimumStock: 10
 *               supplier: "FoodMart"
 *               pricePerUnit: 3.5
 *               lastRestocked: "2026-03-30T00:00:00.000Z"
 *       400:
 *         description: Validation error
 */
router.post('/', async (req, res) => {
  try {
    const created = await InventoryItem.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Bad Request' });
  }
});

/**
 * @swagger
 * /inventory/{id}:
 *   put:
 *     summary: Update an inventory item by ID
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/InventoryItem'
 *     responses:
 *       200:
 *         description: Inventory item updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/InventoryItem'
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0201"
 *               itemName: "Dish Soap"
 *               category: "Cleaning"
 *               quantity: 12
 *               unit: "liters"
 *               minimumStock: 10
 *               supplier: "CleanCo"
 *               pricePerUnit: 1.2
 *               lastRestocked: "2026-03-30T00:00:00.000Z"
 *       404:
 *         description: Inventory item not found
 *       400:
 *         description: Validation error / invalid ID
 */
router.put('/:id', async (req, res) => {
  try {
    const updated = await InventoryItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Inventory item not found' });
    return res.status(200).json(updated);
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Bad Request' });
  }
});

/**
 * @swagger
 * /inventory/{id}:
 *   delete:
 *     summary: Delete an inventory item by ID
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Inventory item deleted
 *         content:
 *           application/json:
 *             example:
 *               message: "Inventory item deleted successfully"
 *       404:
 *         description: Inventory item not found
 */
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await InventoryItem.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Inventory item not found' });
    return res.status(200).json({ message: 'Inventory item deleted successfully' });
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Invalid inventory item id' });
  }
});

module.exports = router;

