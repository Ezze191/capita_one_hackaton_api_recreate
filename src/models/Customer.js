const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  street_number: String,
  street_name: String,
  city: String,
  state: String,
  zip: String
}, { _id: false });

const customerSchema = new mongoose.Schema({
  first_name: {
    type: String,
    required: true
  },
  last_name: {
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

module.exports = mongoose.model('Customer', customerSchema);

