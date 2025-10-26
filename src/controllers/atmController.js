const ATM = require('../models/ATM');

// Helper function to calculate distance between two coordinates
function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 3958.8; // Earth's radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// GET /atms - Get all ATMs
exports.getAllATMs = async (req, res) => {
  try {
    const { lat, lng, rad } = req.query;
    
    let atms = await ATM.find();
    
    // Filter by location if provided
    if (lat && lng && rad) {
      const latitude = parseFloat(lat);
      const longitude = parseFloat(lng);
      const radius = parseInt(rad);
      
      atms = atms.filter(atm => {
        const distance = calculateDistance(
          latitude,
          longitude,
          atm.geocode.lat,
          atm.geocode.lng
        );
        return distance <= radius;
      });
    }
    
    res.json(atms);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'error fetching ATMs',
      fields: error.message
    });
  }
};

// GET /atms/:id - Get ATM by id
exports.getATMById = async (req, res) => {
  try {
    const atm = await ATM.findById(req.params.id);
    
    if (!atm) {
      return res.status(404).json({
        code: 404,
        message: 'ATM id does not exist',
        fields: req.params.id
      });
    }
    
    res.json(atm);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'ATM id does not exist',
      fields: error.message
    });
  }
};

