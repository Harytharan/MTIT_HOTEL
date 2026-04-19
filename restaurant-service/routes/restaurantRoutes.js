const express = require('express');
const MenuItem = require('../models/MenuItem');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Restaurant
 *   description: Restaurant menu item management
 */

/**
 * @swagger
 * /restaurant:
 *   get:
 *     summary: Get all menu items
 *     tags: [Restaurant]
 *     responses:
 *       200:
 *         description: Menu items list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/MenuItem'
 *             example:
 *               - _id: "60f9f2d5e1d3f23f9c0a0001"
 *                 itemName: "Chicken Pasta"
 *                 category: "Main Course"
 *                 price: 5500
 *                 description: "Creamy chicken pasta"
 *                 isAvailable: true
 *                 preparationTime: 20
 *                 createdAt: "2026-03-30T00:00:00.000Z"
 *               - _id: "60f9f2d5e1d3f23f9c0a0002"
 *                 itemName: "Caesar Salad"
 *                 category: "Salad"
 *                 price: 2200
 *                 isAvailable: true
 *                 preparationTime: 10
 *                 createdAt: "2026-03-30T00:00:00.000Z"
 *       500:
 *         description: Server error
 */
router.get('/', async (req, res) => {
  try {
    const items = await MenuItem.find();
    return res.status(200).json(items);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

/**
 * @swagger
 * /restaurant/category/{cat}:
 *   get:
 *     summary: Get menu items by category
 *     tags: [Restaurant]
 *     parameters:
 *       - in: path
 *         name: cat
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Filtered menu items list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/MenuItem'
 *             example:
 *               - _id: "60f9f2d5e1d3f23f9c0a0002"
 *                 itemName: "Caesar Salad"
 *                 category: "Salad"
 *                 price: 2200
 *                 isAvailable: true
 *                 preparationTime: 10
 *                 createdAt: "2026-03-30T00:00:00.000Z"
 *       500:
 *         description: Server error
 */
router.get('/category/:cat', async (req, res) => {
  try {
    const items = await MenuItem.find({ category: req.params.cat });
    return res.status(200).json(items);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

/**
 * @swagger
 * /restaurant/{id}:
 *   get:
 *     summary: Get a menu item by ID
 *     tags: [Restaurant]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Menu item found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MenuItem'
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0001"
 *               itemName: "Chicken Pasta"
 *               category: "Main Course"
 *               price: 5500
 *               description: "Creamy chicken pasta"
 *               isAvailable: true
 *               preparationTime: 20
 *               createdAt: "2026-03-30T00:00:00.000Z"
 *       404:
 *         description: Menu item not found
 *       400:
 *         description: Invalid ID
 */
router.get('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Menu item not found' });
    return res.status(200).json(item);
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Invalid menu item id' });
  }
});

/**
 * @swagger
 * /restaurant:
 *   post:
 *     summary: Create a new menu item
 *     tags: [Restaurant]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MenuItem'
 *           example:
 *             itemName: "Chicken Pasta"
 *             category: "Main Course"
 *             price: 5500
 *             description: "Creamy chicken pasta"
 *             isAvailable: true
 *             preparationTime: 20
 *     responses:
 *       201:
 *         description: Menu item created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MenuItem'
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0003"
 *               itemName: "Chocolate Cake"
 *               category: "Dessert"
 *               price: 3000
 *               description: "Rich chocolate cake"
 *               isAvailable: true
 *               preparationTime: 15
 *               createdAt: "2026-03-30T00:00:00.000Z"
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', async (req, res) => {
  try {
    const created = await MenuItem.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Bad Request' });
  }
});

/**
 * @swagger
 * /restaurant/{id}:
 *   put:
 *     summary: Update a menu item by ID
 *     tags: [Restaurant]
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
 *             $ref: '#/components/schemas/MenuItem'
 *     responses:
 *       200:
 *         description: Menu item updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MenuItem'
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0001"
 *               itemName: "Chicken Pasta (Updated)"
 *               category: "Main Course"
 *               price: 6000
 *               description: "Creamy chicken pasta - updated"
 *               isAvailable: false
 *               preparationTime: 22
 *               createdAt: "2026-03-30T00:00:00.000Z"
 *       404:
 *         description: Menu item not found
 *       400:
 *         description: Validation error / invalid ID
 *       500:
 *         description: Server error
 */
router.put('/:id', async (req, res) => {
  try {
    const updated = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Menu item not found' });
    return res.status(200).json(updated);
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Bad Request' });
  }
});

/**
 * @swagger
 * /restaurant/{id}:
 *   delete:
 *     summary: Delete a menu item by ID
 *     tags: [Restaurant]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Menu item deleted
 *         content:
 *           application/json:
 *             example:
 *               message: "Menu item deleted successfully"
 *       404:
 *         description: Menu item not found
 *       400:
 *         description: Invalid ID
 */
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await MenuItem.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Menu item not found' });
    return res.status(200).json({ message: 'Menu item deleted successfully' });
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Invalid menu item id' });
  }
});

module.exports = router;

