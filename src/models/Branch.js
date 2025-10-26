const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  street_number: String,
  street_name: String,
  city: String,
  state: String,
  zip: String
}, { _id: false });

const branchSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  hours: [{
    type: String
  }],
  phone_number: {
    type: String,
    required: true
  },
  address: {
    type: addressSchema,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Branch', branchSchema);

