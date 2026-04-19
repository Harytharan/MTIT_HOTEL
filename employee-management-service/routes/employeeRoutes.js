const express = require('express');
const Employee = require('../models/Employee');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Employees
 *   description: Employee management
 */

/**
 * @swagger
 * /employees:
 *   get:
 *     summary: Get all employees
 *     tags: [Employees]
 *     responses:
 *       200:
 *         description: Employees list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Employee'
 *             example:
 *               - _id: "60f9f2d5e1d3f23f9c0a0001"
 *                 employeeId: "E-100"
 *                 firstName: "Jane"
 *                 lastName: "Perera"
 *                 role: "Manager"
 *                 department: "Front Office"
 *                 salary: 120000
 *                 phone: "0771234567"
 *                 email: "jane@example.com"
 *                 hireDate: "2026-03-30T00:00:00.000Z"
 *                 isActive: true
 *       500:
 *         description: Server error
 */
router.get('/', async (req, res) => {
  try {
    const employees = await Employee.find();
    return res.status(200).json(employees);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

/**
 * @swagger
 * /employees/department/{dept}:
 *   get:
 *     summary: Get employees by department
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: dept
 *         required: true
 *         schema:
 *           type: string
 *         description: Department name
 *     responses:
 *       200:
 *         description: Filtered employees list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Employee'
 *             example:
 *               - _id: "60f9f2d5e1d3f23f9c0a0004"
 *                 employeeId: "E-104"
 *                 firstName: "Kasun"
 *                 lastName: "Silva"
 *                 role: "Receptionist"
 *                 department: "Front Office"
 *                 salary: 65000
 *                 isActive: true
 *       500:
 *         description: Server error
 */
router.get('/department/:dept', async (req, res) => {
  try {
    const employees = await Employee.find({ department: req.params.dept });
    return res.status(200).json(employees);
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

/**
 * @swagger
 * /employees/{id}:
 *   get:
 *     summary: Get an employee by ID
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Employee found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Employee'
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0001"
 *               employeeId: "E-104"
 *               firstName: "Kasun"
 *               lastName: "Silva"
 *               role: "Receptionist"
 *               department: "Front Office"
 *               salary: 65000
 *               phone: "0771234567"
 *               email: "kasun@example.com"
 *               hireDate: "2026-03-30T00:00:00.000Z"
 *               isActive: true
 *       404:
 *         description: Employee not found
 *       400:
 *         description: Invalid ID
 *       500:
 *         description: Server error
 */
router.get('/:id', async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    return res.status(200).json(employee);
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Invalid employee id' });
  }
});

/**
 * @swagger
 * /employees:
 *   post:
 *     summary: Create a new employee
 *     tags: [Employees]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Employee'
 *           example:
 *             employeeId: "E-110"
 *             firstName: "Dineth"
 *             lastName: "Fernando"
 *             role: "Housekeeper"
 *             department: "Housekeeping"
 *             salary: 55000
 *             phone: "0712223344"
 *             email: "dineth@example.com"
 *             isActive: true
 *     responses:
 *       201:
 *         description: Employee created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Employee'
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0002"
 *               employeeId: "E-110"
 *               firstName: "Dineth"
 *               lastName: "Fernando"
 *               role: "Housekeeper"
 *               department: "Housekeeping"
 *               salary: 55000
 *               phone: "0712223344"
 *               email: "dineth@example.com"
 *               hireDate: "2026-03-30T00:00:00.000Z"
 *               isActive: true
 *       400:
 *         description: Validation error / duplicate employeeId
 *       500:
 *         description: Server error
 */
router.post('/', async (req, res) => {
  try {
    const created = await Employee.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    if (err && err.code === 11000) return res.status(400).json({ message: 'Duplicate employeeId' });
    return res.status(400).json({ message: err.message || 'Bad Request' });
  }
});

/**
 * @swagger
 * /employees/{id}:
 *   put:
 *     summary: Update an employee by ID
 *     tags: [Employees]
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
 *             $ref: '#/components/schemas/Employee'
 *     responses:
 *       200:
 *         description: Employee updated
 *         content:
 *           application/json:
 *             example:
 *               _id: "60f9f2d5e1d3f23f9c0a0001"
 *               employeeId: "E-104"
 *               firstName: "Kasun"
 *               lastName: "Silva"
 *               role: "Receptionist"
 *               department: "Front Office"
 *               salary: 70000
 *               phone: "0771234567"
 *               email: "kasun@example.com"
 *               hireDate: "2026-03-30T00:00:00.000Z"
 *               isActive: true
 *       404:
 *         description: Employee not found
 *       400:
 *         description: Validation error / invalid ID
 *       500:
 *         description: Server error
 */
router.put('/:id', async (req, res) => {
  try {
    const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Employee not found' });
    return res.status(200).json(updated);
  } catch (err) {
    if (err && err.code === 11000) return res.status(400).json({ message: 'Duplicate employeeId' });
    return res.status(400).json({ message: err.message || 'Bad Request' });
  }
});

/**
 * @swagger
 * /employees/{id}:
 *   delete:
 *     summary: Delete an employee by ID
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Employee deleted
 *         content:
 *           application/json:
 *             example:
 *               message: "Employee deleted successfully"
 *       404:
 *         description: Employee not found
 *       400:
 *         description: Invalid ID
 *       500:
 *         description: Server error
 */
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Employee.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Employee not found' });
    return res.status(200).json({ message: 'Employee deleted successfully' });
  } catch (err) {
    return res.status(400).json({ message: err.message || 'Invalid employee id' });
  }
});

module.exports = router;

