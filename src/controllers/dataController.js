const Account = require('../models/Account');
const Customer = require('../models/Customer');
const Bill = require('../models/Bill');
const ATM = require('../models/ATM');
const Branch = require('../models/Branch');
const Deposit = require('../models/Deposit');
const Loan = require('../models/Loan');
const Merchant = require('../models/Merchant');
const Purchase = require('../models/Purchase');
const Transfer = require('../models/Transfer');
const Withdrawal = require('../models/Withdrawal');

// DELETE /data - Delete data by type
exports.deleteData = async (req, res) => {
  try {
    const { type } = req.query;
    
    if (!type) {
      return res.status(400).json({
        code: 400,
        message: 'No type specified. No data will be deleted.',
        fields: 'type parameter is required'
      });
    }
    
    let result;
    
    switch (type.toLowerCase()) {
      case 'accounts':
        result = await Account.deleteMany({});
        break;
      case 'customers':
        result = await Customer.deleteMany({});
        break;
      case 'bills':
        result = await Bill.deleteMany({});
        break;
      case 'atms':
        result = await ATM.deleteMany({});
        break;
      case 'branches':
        result = await Branch.deleteMany({});
        break;
      case 'deposits':
        result = await Deposit.deleteMany({});
        break;
      case 'loans':
        result = await Loan.deleteMany({});
        break;
      case 'merchants':
        result = await Merchant.deleteMany({});
        break;
      case 'purchases':
        result = await Purchase.deleteMany({});
        break;
      case 'transfers':
        result = await Transfer.deleteMany({});
        break;
      case 'withdrawals':
        result = await Withdrawal.deleteMany({});
        break;
      default:
        return res.status(404).json({
          code: 404,
          message: 'Invalid collection type',
          fields: type
        });
    }
    
    res.status(204).send();
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'error deleting data',
      fields: error.message
    });
  }
};

