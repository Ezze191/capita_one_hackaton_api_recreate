const Merchant = require('../models/Merchant');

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

// GET /merchants - Get all merchants
exports.getAllMerchants = async (req, res) => {
  try {
    const { lat, lng, rad } = req.query;
    
    let merchants = await Merchant.find();
    
    // Filter by location if provided
    if (lat && lng && rad) {
      const latitude = parseFloat(lat);
      const longitude = parseFloat(lng);
      const radius = parseInt(rad);
      
      merchants = merchants.filter(merchant => {
        const distance = calculateDistance(
          latitude,
          longitude,
          merchant.geocode.lat,
          merchant.geocode.lng
        );
        return distance <= radius;
      });
    }
    
    res.json(merchants);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'error fetching merchant',
      fields: error.message
    });
  }
};

// GET /merchants/:id - Get merchant by id
exports.getMerchantById = async (req, res) => {
  try {
    const merchant = await Merchant.findById(req.params.id);
    
    if (!merchant) {
      return res.status(404).json({
        code: 404,
        message: 'merchant id does not exist',
        fields: req.params.id
      });
    }
    
    res.json(merchant);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'merchant id does not exist',
      fields: error.message
    });
  }
};

// POST /merchants - Create merchant
exports.createMerchant = async (req, res) => {
  try {
    const merchant = new Merchant(req.body);
    await merchant.save();
    
    res.status(201).json({
      code: 201,
      message: 'Merchant created successfully',
      objectCreated: merchant
    });
  } catch (error) {
    res.status(400).json({
      code: 400,
      message: 'invalid input for merchant',
      fields: error.message
    });
  }
};

// PUT /merchants/:id - Update merchant
exports.updateMerchant = async (req, res) => {
  try {
    const merchant = await Merchant.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!merchant) {
      return res.status(404).json({
        code: 404,
        message: 'merchant id does not exist',
        fields: req.params.id
      });
    }
    
    res.status(202).json(merchant);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'merchant id does not exist',
      fields: error.message
    });
  }
};

