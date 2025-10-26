const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  street_number: String,
  street_name: String,
  city: String,
  state: String,
  zip: String
}, { _id: false });

const geocodeSchema = new mongoose.Schema({
  lat: {
    type: Number,
    required: true
  },
  lng: {
    type: Number,
    required: true
  }
}, { _id: false });

const merchantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  address: {
    type: addressSchema,
    required: true
  },
  geocode: {
    type: geocodeSchema,
    required: true
  }
}, {
  timestamps: true
});

// Index for geospatial queries
merchantSchema.index({ 'geocode.lat': 1, 'geocode.lng': 1 });

module.exports = mongoose.model('Merchant', merchantSchema);

