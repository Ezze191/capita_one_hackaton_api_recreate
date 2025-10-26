const Branch = require('../models/Branch');

// GET /branches - Get all branches
exports.getAllBranches = async (req, res) => {
  try {
    const branches = await Branch.find();
    res.json(branches);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'error fetching branches',
      fields: error.message
    });
  }
};

// GET /branches/:id - Get branch by id
exports.getBranchById = async (req, res) => {
  try {
    const branch = await Branch.findById(req.params.id);
    
    if (!branch) {
      return res.status(404).json({
        code: 404,
        message: 'branch id does not exist',
        fields: req.params.id
      });
    }
    
    res.json(branch);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'branch id does not exist',
      fields: error.message
    });
  }
};

