const Purchase = require('../models/Purchase');
const Account = require('../models/Account');

// GET /accounts/:id/purchases - Get all purchases for an account
exports.getPurchasesByAccountId = async (req, res) => {
  try {
    const purchases = await Purchase.find({ payer_id: req.params.id });
    res.json(purchases);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'account not found',
      fields: error.message
    });
  }
};

// GET /merchants/:id/purchases - Get all purchases by merchant
exports.getPurchasesByMerchantId = async (req, res) => {
  try {
    const purchases = await Purchase.find({ merchant_id: req.params.id });
    res.json(purchases);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'merchant or purchases not found',
      fields: error.message
    });
  }
};

// GET /merchants/:id/accounts/:accountId/purchases - Get all purchases by merchant and account
exports.getPurchasesByMerchantAndAccount = async (req, res) => {
  try {
    const purchases = await Purchase.find({
      merchant_id: req.params.id,
      payer_id: req.params.accountId
    });
    res.json(purchases);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'merchant or purchases not found',
      fields: error.message
    });
  }
};

// GET /purchases/:id - Get purchase by id
exports.getPurchaseById = async (req, res) => {
  try {
    const purchase = await Purchase.findById(req.params.id);
    
    if (!purchase) {
      return res.status(404).json({
        code: 404,
        message: 'purchase id does not exist',
        fields: req.params.id
      });
    }
    
    res.json(purchase);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'purchase id does not exist',
      fields: error.message
    });
  }
};

// POST /accounts/:id/purchases - Create a purchase
exports.createPurchase = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id);
    
    if (!account) {
      return res.status(404).json({
        code: 404,
        message: 'account not found',
        fields: req.params.id
      });
    }
    
    const purchaseData = {
      ...req.body,
      payer_id: req.params.id,
      type: 'merchant'
    };
    
    const purchase = new Purchase(purchaseData);
    await purchase.save();
    
    res.status(201).json({
      code: 201,
      message: 'Purchase created successfully',
      objectCreated: purchase
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'account not found',
      fields: error.message
    });
  }
};

// PUT /purchases/:id - Update purchase
exports.updatePurchase = async (req, res) => {
  try {
    const purchase = await Purchase.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!purchase) {
      return res.status(404).json({
        code: 404,
        message: 'purchase id does not exist',
        fields: req.params.id
      });
    }
    
    res.status(202).json({
      code: 202,
      message: 'Purchase updated successfully',
      fields: ''
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'purchase id does not exist',
      fields: error.message
    });
  }
};

// DELETE /purchases/:id - Delete purchase
exports.deletePurchase = async (req, res) => {
  try {
    const purchase = await Purchase.findByIdAndDelete(req.params.id);
    
    if (!purchase) {
      return res.status(404).json({
        code: 404,
        message: 'purchase id does not exist',
        fields: req.params.id
      });
    }
    
    res.status(204).send();
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'purchase id does not exist',
      fields: error.message
    });
  }
};

