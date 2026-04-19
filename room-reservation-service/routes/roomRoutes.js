const express = require('express');
const mongoose = require('mongoose');
const Room = require('../models/Room');

const router = express.Router();

// ─── Reusable Validation Helper ───────────────────────────────────────────────

/**
 * Validates room input fields.
 * @param {object} body - Request body
 * @param {boolean} isUpdate - If true, fields are optional
 * @returns {string[]} Array of error messages (empty if valid)
 */
function validateRoomInput(body, isUpdate = false) {
  const errors = [];
  const { roomNumber, type, pricePerNight, floor, isAvailable, description } = body;

  const VALID_TYPES = ['Single', 'Double', 'Suite', 'Deluxe'];

  // roomNumber
  if (!isUpdate || roomNumber !== undefined) {
    if (!roomNumber && !isUpdate) {
      errors.push('roomNumber is required');
    } else if (roomNumber !== undefined) {
      if (typeof roomNumber !== 'string' || roomNumber.trim() === '') {
        errors.push('roomNumber must be a non-empty string');
      } else if (roomNumber.trim().length > 10) {
        errors.push('roomNumber must be 10 characters or less');
      }
    }
  }

  // type
  if (!isUpdate || type !== undefined) {
    if (!type && !isUpdate) {
      errors.push('type is required');
    } else if (type !== undefined) {
      if (!VALID_TYPES.includes(type)) {
        errors.push(`type must be one of: ${VALID_TYPES.join(', ')}`);
      }
    }
  }

  // pricePerNight
  if (!isUpdate || pricePerNight !== undefined) {
    if (pricePerNight === undefined && !isUpdate) {
      errors.push('pricePerNight is required');
    } else if (pricePerNight !== undefined) {
      if (typeof pricePerNight !== 'number' || isNaN(pricePerNight)) {
        errors.push('pricePerNight must be a number');
      } else if (pricePerNight <= 0) {
        errors.push('pricePerNight must be greater than 0');
      }
    }
  }

  // floor (optional but if provided, validate)
  if (floor !== undefined) {
    if (typeof floor !== 'number' || isNaN(floor)) {
      errors.push('floor must be a number');
    } else if (floor < 1) {
      errors.push('floor must be at least 1');
    }
  }

  // isAvailable (optional but if provided, validate)
  if (isAvailable !== undefined) {
    if (typeof isAvailable !== 'boolean') {
      errors.push('isAvailable must be a boolean (true or false)');
    }
  }

  // description (optional but if provided, validate)
  if (description !== undefined) {
    if (typeof description !== 'string') {
      errors.push('description must be a string');
    } else if (description.length > 300) {
      errors.push('description must be 300 characters or less');
    }
  }

  return errors;
}

// ─── Reusable ID Validator ────────────────────────────────────────────────────

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// ─── Routes ───────────────────────────────────────────────────────────────────

/**
 * @swagger
 * tags:
 *   name: Rooms
 *   description: Room reservation management
 */

/**
 * @swagger
 * /rooms:
 *   get:
 *     summary: Get all rooms
 *     tags: [Rooms]
 *     responses:
 *       200:
 *         description: List of rooms
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Room'
 *             example:
 *               - _id: "60f9f2d5e1d3f23f9c0a0001"
 *                 roomNumber: "101"
 *                 type: "Single"
 *                 pricePerNight: 5000
 *                 isAvailable: true
 *                 floor: 1
 *                 description: "Single bed"
 *                 createdAt: "2026-03-30T00:00:00.000Z"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             example:
 *               message: "Internal Server Error"
 */
router.get('/', async (req, res) => {
  try {
    const rooms = await Room.find();
    return res.status(200).json(rooms);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

/**
 * @swagger
 * /rooms/available:
 *   get:
 *     summary: Get only available rooms
 *     tags: [Rooms]
 *     responses:
 *       200:
 *         description: List of available rooms
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Room'
 *             example:
 *               - _id: "60f9f2d5e1d3f23f9c0a0002"
 *                 roomNumber: "102"
 *                 type: "Double"
 *                 pricePerNight: 8000
 *                 isAvailable: true
 *                 floor: 1
 *                 createdAt: "2026-03-30T00:00:00.000Z"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             example:
 *               message: "Internal Server Error"
 */
router.get('/available', async (req, res) => {
  try {
    const rooms = await Room.find({ isAvailable: true });
    return res.status(200).json(rooms);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

/**
 * @swagger
 * /rooms/{id}:
 *   get:
 *     summary: Get a room by ID
 *     tags: [Rooms]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Room MongoDB ID
 *     responses:
 *       200:
 *         description: Room found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Room'
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0001"
 *               roomNumber: "101"
 *               type: "Single"
 *               pricePerNight: 5000
 *               isAvailable: true
 *               floor: 1
 *               createdAt: "2026-03-30T00:00:00.000Z"
 *       404:
 *         description: Room not found
 *         content:
 *           application/json:
 *             example:
 *               message: "Room not found"
 *       400:
 *         description: Invalid ID
 *         content:
 *           application/json:
 *             example:
 *               message: "Invalid room id"
 *       500:
 *         description: Server error
 */
router.get('/:id', async (req, res) => {
  // Validate MongoDB ID format before querying
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid room id format' });
  }

  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: 'Room not found' });
    return res.status(200).json(room);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

/**
 * @swagger
 * /rooms:
 *   post:
 *     summary: Create a new room
 *     tags: [Rooms]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Room'
 *           example:
 *             roomNumber: "103"
 *             type: "Suite"
 *             pricePerNight: 12000
 *             isAvailable: true
 *             floor: 2
 *             description: "Suite with sea view"
 *     responses:
 *       201:
 *         description: Room created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Room'
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0003"
 *               roomNumber: "103"
 *               type: "Suite"
 *               pricePerNight: 12000
 *               isAvailable: true
 *               floor: 2
 *               description: "Suite with sea view"
 *               createdAt: "2026-03-30T00:00:00.000Z"
 *       400:
 *         description: Validation error / duplicate roomNumber
 *         content:
 *           application/json:
 *             example:
 *               message: "Duplicate roomNumber"
 *       500:
 *         description: Server error
 */
router.post('/', async (req, res) => {
  // Validate request body is not empty
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ message: 'Request body cannot be empty' });
  }

  // Run field validations
  const errors = validateRoomInput(req.body, false);
  if (errors.length > 0) {
    return res.status(400).json({ message: 'Validation failed', errors });
  }

  try {
    const createdRoom = await Room.create(req.body);
    return res.status(201).json(createdRoom);
  } catch (err) {
    if (err && err.code === 11000) {
      return res.status(400).json({ message: 'Duplicate roomNumber' });
    }
    return res.status(400).json({ message: err.message || 'Bad Request' });
  }
});

/**
 * @swagger
 * /rooms/{id}:
 *   put:
 *     summary: Update a room by ID
 *     tags: [Rooms]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Room MongoDB ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Room'
 *           example:
 *             roomNumber: "101"
 *             type: "Single"
 *             pricePerNight: 5500
 *             isAvailable: false
 *             floor: 1
 *             description: "Updated description"
 *     responses:
 *       200:
 *         description: Room updated
 *         content:
 *           application/json:
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0001"
 *               roomNumber: "101"
 *               type: "Single"
 *               pricePerNight: 5500
 *               isAvailable: false
 *               floor: 1
 *               description: "Updated description"
 *               createdAt: "2026-03-30T00:00:00.000Z"
 *       404:
 *         description: Room not found
 *         content:
 *           application/json:
 *             example:
 *               message: "Room not found"
 *       400:
 *         description: Validation error / invalid ID
 *       500:
 *         description: Server error
 */
router.put('/:id', async (req, res) => {
  // Validate MongoDB ID format
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid room id format' });
  }

  // Validate request body is not empty
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ message: 'Request body cannot be empty' });
  }

  // Run field validations (isUpdate = true, so fields are optional)
  const errors = validateRoomInput(req.body, true);
  if (errors.length > 0) {
    return res.status(400).json({ message: 'Validation failed', errors });
  }

  try {
    const updated = await Room.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Room not found' });
    return res.status(200).json(updated);
  } catch (err) {
    if (err && err.code === 11000) {
      return res.status(400).json({ message: 'Duplicate roomNumber' });
    }
    return res.status(400).json({ message: err.message || 'Bad Request' });
  }
});

/**
 * @swagger
 * /rooms/{id}:
 *   delete:
 *     summary: Delete a room by ID
 *     tags: [Rooms]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Room MongoDB ID
 *     responses:
 *       200:
 *         description: Room deleted
 *         content:
 *           application/json:
 *             example:
 *               message: "Room deleted successfully"
 *       404:
 *         description: Room not found
 *         content:
 *           application/json:
 *             example:
 *               message: "Room not found"
 *       400:
 *         description: Invalid ID
 *       500:
 *         description: Server error
 */
router.delete('/:id', async (req, res) => {
  // Validate MongoDB ID format
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid room id format' });
  }

  try {
    const deleted = await Room.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Room not found' });
    return res.status(200).json({ message: 'Room deleted successfully' });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

module.exports = router;