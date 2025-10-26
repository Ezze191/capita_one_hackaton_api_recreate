const Bill = require('../models/Bill');
const Account = require('../models/Account');

// GET /accounts/:id/bills - Get all bills for an account
exports.getBillsByAccountId = async (req, res) => {
  try {
    const bills = await Bill.find({ account_id: req.params.id });
    res.json(bills);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'error fetching bills',
      fields: error.message
    });
  }
};

// GET /bills/:billId - Get bill by id
exports.getBillById = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.billId);
    
    if (!bill) {
      return res.status(404).json({
        code: 404,
        message: 'bill id does not exist',
        fields: req.params.billId
      });
    }
    
    res.json(bill);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'bill id does not exist',
      fields: error.message
    });
  }
};

// GET /customers/:id/bills - Get bills by customer id
exports.getBillsByCustomerId = async (req, res) => {
  try {
    const accounts = await Account.find({ customer_id: req.params.id });
    
    if (accounts.length === 0) {
      return res.status(404).json({
        code: 404,
        message: 'customer id does not exist',
        fields: req.params.id
      });
    }
    
    const accountIds = accounts.map(acc => acc._id);
    const bills = await Bill.find({ account_id: { $in: accountIds } });
    
    res.json(bills);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'customer id does not exist',
      fields: error.message
    });
  }
};

// POST /accounts/:id/bills - Create a bill
exports.createBill = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id);
    
    if (!account) {
      return res.status(404).json({
        code: 404,
        message: 'account not found',
        fields: req.params.id
      });
    }
    
    const billData = {
      ...req.body,
      account_id: req.params.id,
      creation_date: new Date()
    };
    
    // Calculate upcoming payment date if recurring
    if (req.body.recurring_date && req.body.recurring_date > 0) {
      const nextDate = new Date(req.body.payment_date);
      nextDate.setDate(nextDate.getDate() + req.body.recurring_date);
      billData.upcoming_payment_date = nextDate;
    }
    
    const bill = new Bill(billData);
    await bill.save();
    
    res.status(201).json({
      code: 201,
      message: 'Bill created successfully',
      objectCreated: bill
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'account not found',
      fields: error.message
    });
  }
};

// PUT /bills/:billId - Update bill
exports.updateBill = async (req, res) => {
  try {
    const bill = await Bill.findByIdAndUpdate(
      req.params.billId,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!bill) {
      return res.status(404).json({
        code: 404,
        message: 'bill id does not exist',
        fields: req.params.billId
      });
    }
    
    res.status(202).json({
      code: 202,
      message: 'Bill updated successfully',
      fields: ''
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'bill id does not exist',
      fields: error.message
    });
  }
};

// DELETE /bills/:billId - Delete bill
exports.deleteBill = async (req, res) => {
  try {
    const bill = await Bill.findByIdAndDelete(req.params.billId);
    
    if (!bill) {
      return res.status(404).json({
        code: 404,
        message: 'bill id does not exist',
        fields: req.params.billId
      });
    }
    
    res.status(204).send();
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'bill id does not exist',
      fields: error.message
    });
  }
};

