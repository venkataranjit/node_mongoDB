const mongoose = require("mongoose");
const Employee = require("../models/Employee");

// Create a new employee
exports.createEmployee = async (req, res) => {
  try {
    const { name, position, id, phone } = req.body;
    const newEmployee = new Employee({ name, position, id, phone });
    await newEmployee.save();
    res.status(201).json(newEmployee);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  } 
};

// Get all employees
exports.getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Additional controller methods (e.g., getEmployeeById, updateEmployee, deleteEmployee) can be added here      
exports.getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findOne({ id: Number(req.params.id) });        
    if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json(employee);
    } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
    }
};

exports.updateEmployee = async (req, res) => {
  try {
    const updatedEmployee = await Employee.findOneAndUpdate(
    { id: Number(req.params.id) }, 
  req.body,
  { new: true, runValidators: true }
    );
    if (!updatedEmployee) {
        return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json(updatedEmployee);
    }
    catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
    }   
};
exports.deleteEmployee = async (req, res) => {
    try {
        const deletedEmployee = await Employee.findOneAndDelete({id: Number(req.params.id)});
        if (!deletedEmployee) {
            return res.status(404).json({ message: "Employee not found" });
        }
        res.status(200).json({ message: "Employee deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }   
};


