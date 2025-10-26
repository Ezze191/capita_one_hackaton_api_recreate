const mongoose = require('mongoose');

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

const atmSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  language_list: [{
    type: String
  }],
  geocode: {
    type: geocodeSchema,
    required: true
  },
  hours: [{
    type: String
  }],
  accessibility: {
    type: Boolean,
    default: false
  },
  amount_left: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for geospatial queries
atmSchema.index({ 'geocode.lat': 1, 'geocode.lng': 1 });

module.exports = mongoose.model('ATM', atmSchema);

