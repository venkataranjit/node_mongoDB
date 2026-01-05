const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  position: {
    type: String,
    required: true,
  },
  id:{
    type: Number,
    required: true,
    unique: true,
  },
  phone:{
    type: Number,
    required: true,
  }
});
module.exports = mongoose.model('Employee', employeeSchema);