const express = require('express');
const Vehicle = require('../models/Vehicle');

const router = express.Router();
const ALLOWED_VEHICLE_TYPES = ['Sedan', 'Van', 'Bus', 'Limousine', 'SUV'];

function normalizeVehicleId(value) {
  return typeof value === 'string' ? value.trim().toUpperCase() : value;
}

function normalizeVehicleType(value) {
  if (typeof value !== 'string') return null;

  const map = {
    sedan: 'Sedan',
    van: 'Van',
    bus: 'Bus',
    limousine: 'Limousine',
    suv: 'SUV'
  };

  return map[value.trim().toLowerCase()] || null;
}

function sanitizeVehiclePayload(input) {
  const payload = { ...(input || {}) };
  delete payload._id;
  delete payload.__v;
  delete payload.createdAt;
  return payload;
}

/**
 * @swagger
 * tags:
 *   name: Transportation
 *   description: Vehicle management
 */

/**
 * @swagger
 * /transportation:
 *   get:
 *     summary: Get all vehicles
 *     tags: [Transportation]
 *     responses:
 *       200:
 *         description: Vehicles list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Vehicle'
 *             example:
 *               - _id: "60f9f2d5e1d3f23f9c0a0301"
 *                 vehicleId: "V-200"
 *                 type: "SUV"
 *                 plateNumber: "WP-1234"
 *                 capacity: 5
 *                 driverName: "Amal"
 *                 driverPhone: "0773334444"
 *                 status: "Available"
 *                 pricePerKm: 80
 *                 createdAt: "2026-03-30T00:00:00.000Z"
 *               - _id: "60f9f2d5e1d3f23f9c0a0302"
 *                 vehicleId: "V-201"
 *                 type: "Van"
 *                 plateNumber: "CA-5678"
 *                 capacity: 12
 *                 driverName: "Kamal"
 *                 driverPhone: "0701234567"
 *                 status: "On Trip"
 *                 pricePerKm: 100
 *                 createdAt: "2026-03-29T00:00:00.000Z"
 */
router.get('/', async (req, res) => {
  try {
    const vehicles = await Vehicle.find();
    return res.status(200).json(vehicles);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

/**
 * @swagger
 * /transportation/available:
 *   get:
 *     summary: Get only available vehicles
 *     tags: [Transportation]
 *     responses:
 *       200:
 *         description: Available vehicles list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Vehicle'
 *             example:
 *               - _id: "60f9f2d5e1d3f23f9c0a0301"
 *                 vehicleId: "V-200"
 *                 type: "SUV"
 *                 plateNumber: "WP-1234"
 *                 capacity: 5
 *                 driverName: "Amal"
 *                 driverPhone: "0773334444"
 *                 status: "Available"
 *                 pricePerKm: 80
 *                 createdAt: "2026-03-30T00:00:00.000Z"
 */
router.get('/available', async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ status: 'Available' });
    return res.status(200).json(vehicles);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

/**
 * @swagger
 * /transportation/type/{type}:
 *   get:
 *     summary: Get vehicles by type
 *     tags: [Transportation]
 *     parameters:
 *       - in: path
 *         name: type
 *         required: true
 *         schema:
 *           type: string
 *         description: Vehicle type (Sedan, Van, Bus, Limousine, SUV)
 *     responses:
 *       200:
 *         description: Vehicles filtered by type
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Vehicle'
 *             example:
 *               - _id: "T0200"
 *                 vehicleId: "V-200"
 *                 type: "SUV"
 *                 plateNumber: "WP-1234"
 *                 capacity: 5
 *                 driverName: "Amal"
 *                 driverPhone: "0773334444"
 *                 status: "Available"
 *                 pricePerKm: 80
 *                 createdAt: "2026-03-30T00:00:00.000Z"
 *       400:
 *         description: Invalid vehicle type
 */
router.get('/type/:type', async (req, res) => {
  try {
    const type = normalizeVehicleType(req.params.type);
    if (!type) {
      return res.status(400).json({
        message: `Invalid vehicle type. Allowed types: ${ALLOWED_VEHICLE_TYPES.join(', ')}`
      });
    }

    const vehicles = await Vehicle.find({ type });
    return res.status(200).json(vehicles);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

/**
 * @swagger
 * /transportation/{vehicleId}:
 *   get:
 *     summary: Get a vehicle by vehicleId
 *     tags: [Transportation]
 *     parameters:
 *       - in: path
 *         name: vehicleId
 *         required: true
 *         schema:
 *           type: string
 *         description: Vehicle business ID (example V-200)
 *     responses:
 *       200:
 *         description: Vehicle found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Vehicle'
 *             example:
 *               _id: "T0200"
 *               vehicleId: "V-200"
 *               type: "SUV"
 *               plateNumber: "WP-1234"
 *               capacity: 5
 *               driverName: "Amal"
 *               driverPhone: "0773334444"
 *               status: "Available"
 *               pricePerKm: 80
 *               createdAt: "2026-03-30T00:00:00.000Z"
 *       404:
 *         description: Vehicle not found
 *       400:
 *         description: Invalid ID
 */
router.get('/:vehicleId', async (req, res) => {
  try {
    const vehicle = await Vehicle.findOne({ vehicleId: normalizeVehicleId(req.params.vehicleId) });
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
    return res.status(200).json(vehicle);
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Invalid vehicle id' });
  }
});

/**
 * @swagger
 * /transportation:
 *   post:
 *     summary: Create a new vehicle
 *     tags: [Transportation]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Vehicle'
 *           example:
 *             vehicleId: "V-210"
 *             type: "Van"
 *             plateNumber: "CA-5678"
 *             capacity: 12
 *             driverName: "Kamal"
 *             driverPhone: "0701234567"
 *             status: "Available"
 *             pricePerKm: 100
 *     responses:
 *       201:
 *         description: Vehicle created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Vehicle'
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0303"
 *               vehicleId: "V-210"
 *               type: "Van"
 *               plateNumber: "CA-5678"
 *               capacity: 12
 *               driverName: "Kamal"
 *               driverPhone: "0701234567"
 *               status: "Available"
 *               pricePerKm: 100
 *               createdAt: "2026-03-30T00:00:00.000Z"
 *       400:
 *         description: Validation error / duplicate ids
 */
router.post('/', async (req, res) => {
  try {
    const payload = sanitizeVehiclePayload(req.body);
    const created = await Vehicle.create(payload);
    return res.status(201).json(created);
  } catch (err) {
    if (err && err.code === 11000) return res.status(400).json({ message: 'Duplicate vehicleId or plateNumber' });
    return res.status(400).json({ message: err.message || 'Bad Request' });
  }
});

/**
 * @swagger
 * /transportation/{vehicleId}:
 *   put:
 *     summary: Update a vehicle by vehicleId
 *     tags: [Transportation]
 *     parameters:
 *       - in: path
 *         name: vehicleId
 *         required: true
 *         schema:
 *           type: string
 *         description: Vehicle business ID (example V-200)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Vehicle'
 *           example:
 *             vehicleId: "V-200"
 *             type: "SUV"
 *             plateNumber: "WP-1234"
 *             capacity: 5
 *             driverName: "Amal"
 *             driverPhone: "0773334444"
 *             status: "Maintenance"
 *             pricePerKm: 80
 *     responses:
 *       200:
 *         description: Vehicle updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Vehicle'
 *             example:
 *               _id: "T0200"
 *               vehicleId: "V-200"
 *               type: "SUV"
 *               plateNumber: "WP-1234"
 *               capacity: 5
 *               driverName: "Amal"
 *               driverPhone: "0773334444"
 *               status: "Maintenance"
 *               pricePerKm: 80
 *               createdAt: "2026-03-30T00:00:00.000Z"
 *       404:
 *         description: Vehicle not found
 *       400:
 *         description: Validation error / invalid ID
 */
router.put('/:vehicleId', async (req, res) => {
  try {
    const payload = sanitizeVehiclePayload(req.body);
    const updated = await Vehicle.findOneAndUpdate({ vehicleId: normalizeVehicleId(req.params.vehicleId) }, payload, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Vehicle not found' });
    return res.status(200).json(updated);
  } catch (err) {
    if (err && err.code === 11000) return res.status(400).json({ message: 'Duplicate vehicleId or plateNumber' });
    return res.status(400).json({ message: err.message || 'Bad Request' });
  }
});

/**
 * @swagger
 * /transportation/{vehicleId}:
 *   delete:
 *     summary: Delete a vehicle by vehicleId
 *     tags: [Transportation]
 *     parameters:
 *       - in: path
 *         name: vehicleId
 *         required: true
 *         schema:
 *           type: string
 *         description: Vehicle business ID (example V-200)
 *     responses:
 *       200:
 *         description: Vehicle deleted
 *         content:
 *           application/json:
 *             example:
 *               message: "Vehicle deleted successfully"
 *       404:
 *         description: Vehicle not found
 */
router.delete('/:vehicleId', async (req, res) => {
  try {
    const deleted = await Vehicle.findOneAndDelete({ vehicleId: normalizeVehicleId(req.params.vehicleId) });
    if (!deleted) return res.status(404).json({ message: 'Vehicle not found' });
    return res.status(200).json({ message: 'Vehicle deleted successfully' });
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Invalid vehicle id' });
  }
});

module.exports = router;

