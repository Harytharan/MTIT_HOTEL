const express = require('express');
const Event = require('../models/Event');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Events
 *   description: Event management
 */

/**
 * @swagger
 * /events:
 *   get:
 *     summary: Get all events
 *     tags: [Events]
 *     responses:
 *       200:
 *         description: Events list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Event'
 *             example:
 *               - _id: "60f9f2d5e1d3f23f9c0a0101"
 *                 eventName: "Team Building"
 *                 eventType: "Corporate"
 *                 venue: "Hotel Grand"
 *                 date: "2026-08-15T00:00:00.000Z"
 *                 startTime: "09:00"
 *                 endTime: "17:00"
 *                 capacity: 200
 *                 pricePerPerson: 2500
 *                 isBooked: false
 *                 organizerName: "Nimal"
 *                 organizerPhone: "0775556677"
 *                 createdAt: "2026-03-30T00:00:00.000Z"
 */
router.get('/', async (req, res) => {
  try {
    const events = await Event.find();
    return res.status(200).json(events);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

/**
 * @swagger
 * /events/upcoming:
 *   get:
 *     summary: Get upcoming (future) events
 *     tags: [Events]
 *     responses:
 *       200:
 *         description: Upcoming events list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Event'
 *             example:
 *               - _id: "60f9f2d5e1d3f23f9c0a0101"
 *                 eventName: "Team Building"
 *                 eventType: "Corporate"
 *                 venue: "Hotel Grand"
 *                 date: "2026-08-15T00:00:00.000Z"
 *                 startTime: "09:00"
 *                 endTime: "17:00"
 *                 capacity: 200
 *                 pricePerPerson: 2500
 *                 isBooked: false
 *                 createdAt: "2026-03-30T00:00:00.000Z"
 */
router.get('/upcoming', async (req, res) => {
  try {
    const now = new Date();
    const events = await Event.find({ date: { $gt: now } }).sort({ date: 1 });
    return res.status(200).json(events);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

/**
 * @swagger
 * /events/{id}:
 *   get:
 *     summary: Get an event by ID
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Event found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Event'
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0101"
 *               eventName: "Team Building"
 *               eventType: "Corporate"
 *               venue: "Hotel Grand"
 *               date: "2026-08-15T00:00:00.000Z"
 *               startTime: "09:00"
 *               endTime: "17:00"
 *               capacity: 200
 *               pricePerPerson: 2500
 *               isBooked: false
 *               organizerName: "Nimal"
 *               organizerPhone: "0775556677"
 *               createdAt: "2026-03-30T00:00:00.000Z"
 *       404:
 *         description: Event not found
 *       400:
 *         description: Invalid ID
 */
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    return res.status(200).json(event);
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Invalid event id' });
  }
});

/**
 * @swagger
 * /events:
 *   post:
 *     summary: Create a new event
 *     tags: [Events]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Event'
 *           example:
 *             eventName: "Wedding Party"
 *             eventType: "Wedding"
 *             venue: "Hotel Grand"
 *             date: "2026-09-10T00:00:00.000Z"
 *             startTime: "16:00"
 *             endTime: "22:00"
 *             capacity: 150
 *             pricePerPerson: 4000
 *             isBooked: false
 *             organizerName: "Nimal"
 *             organizerPhone: "0775556677"
 *     responses:
 *       201:
 *         description: Event created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Event'
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0102"
 *               eventName: "Wedding Party"
 *               eventType: "Wedding"
 *               venue: "Hotel Grand"
 *               date: "2026-09-10T00:00:00.000Z"
 *               startTime: "16:00"
 *               endTime: "22:00"
 *               capacity: 150
 *               pricePerPerson: 4000
 *               isBooked: false
 *               organizerName: "Nimal"
 *               organizerPhone: "0775556677"
 *               createdAt: "2026-03-30T00:00:00.000Z"
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', async (req, res) => {
  try {
    const created = await Event.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Bad Request' });
  }
});

/**
 * @swagger
 * /events/{id}:
 *   put:
 *     summary: Update an event by ID
 *     tags: [Events]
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
 *             $ref: '#/components/schemas/Event'
 *     responses:
 *       200:
 *         description: Event updated
 *         content:
 *           application/json:
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0101"
 *               eventName: "Team Building (Updated)"
 *               eventType: "Corporate"
 *               venue: "Hotel Grand"
 *               date: "2026-08-16T00:00:00.000Z"
 *               startTime: "09:30"
 *               endTime: "17:00"
 *               capacity: 200
 *               pricePerPerson: 2600
 *               isBooked: false
 *               organizerName: "Nimal"
 *               organizerPhone: "0775556677"
 *               createdAt: "2026-03-30T00:00:00.000Z"
 *       404:
 *         description: Event not found
 *       400:
 *         description: Validation error / invalid ID
 */
router.put('/:id', async (req, res) => {
  try {
    const updated = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Event not found' });
    return res.status(200).json(updated);
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Bad Request' });
  }
});

/**
 * @swagger
 * /events/{id}:
 *   delete:
 *     summary: Delete an event by ID
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Event deleted
 *         content:
 *           application/json:
 *             example:
 *               message: "Event deleted successfully"
 *       404:
 *         description: Event not found
 *       400:
 *         description: Invalid ID
 */
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Event.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Event not found' });
    return res.status(200).json({ message: 'Event deleted successfully' });
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Invalid event id' });
  }
});

module.exports = router;

