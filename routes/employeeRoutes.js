const express = require('express');

const router = express.Router();
const employeeController = require('../controllers/employeeController');

// Route to create a new employee
router.post('/employees', employeeController.createEmployee);

// Route to get all employees
router.get('/employees', employeeController.getAllEmployees);   

// Route to get an employee by ID
router.get('/employees/:id', employeeController.getEmployeeById);

// Route to update an employee by ID
router.put('/employees/:id', employeeController.updateEmployee);

// Route to delete an employee by ID
router.delete('/employees/:id', employeeController.deleteEmployee);

module.exports = router;
