// Script to seed the database with sample data
const mongoose = require('mongoose');
require('dotenv').config();

const Customer = require('../models/Customer');
const Account = require('../models/Account');
const ATM = require('../models/ATM');
const Branch = require('../models/Branch');
const Merchant = require('../models/Merchant');

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await Customer.deleteMany({});
    await Account.deleteMany({});
    await ATM.deleteMany({});
    await Branch.deleteMany({});
    await Merchant.deleteMany({});

    console.log('Cleared existing data');

    // Create sample customers
    const customers = await Customer.insertMany([
      {
        first_name: 'John',
        last_name: 'Doe',
        address: {
          street_number: '123',
          street_name: 'Main St',
          city: 'New York',
          state: 'NY',
          zip: '10001'
        }
      },
      {
        first_name: 'Jane',
        last_name: 'Smith',
        address: {
          street_number: '456',
          street_name: 'Park Ave',
          city: 'Los Angeles',
          state: 'CA',
          zip: '90001'
        }
      },
      {
        first_name: 'Bob',
        last_name: 'Johnson',
        address: {
          street_number: '789',
          street_name: 'Oak Rd',
          city: 'Chicago',
          state: 'IL',
          zip: '60601'
        }
      }
    ]);

    console.log(`Created ${customers.length} customers`);

    // Create sample accounts
    const accounts = await Account.insertMany([
      {
        type: 'Checking',
        nickname: 'Primary Checking',
        rewards: 0,
        balance: 5000,
        account_number: '1234567890',
        customer_id: customers[0]._id
      },
      {
        type: 'Savings',
        nickname: 'Emergency Fund',
        rewards: 100,
        balance: 15000,
        account_number: '1234567891',
        customer_id: customers[0]._id
      },
      {
        type: 'Credit Card',
        nickname: 'Rewards Card',
        rewards: 2500,
        balance: -1200,
        account_number: '1234567892',
        customer_id: customers[1]._id
      },
      {
        type: 'Checking',
        nickname: 'Business Account',
        rewards: 0,
        balance: 25000,
        account_number: '1234567893',
        customer_id: customers[2]._id
      }
    ]);

    console.log(`Created ${accounts.length} accounts`);

    // Create sample ATMs
    const atms = await ATM.insertMany([
      {
        name: 'Capital One ATM - Times Square',
        language_list: ['en', 'es', 'zh'],
        geocode: {
          lat: 40.7580,
          lng: -73.9855
        },
        hours: [
          'Monday: 24 hours',
          'Tuesday: 24 hours',
          'Wednesday: 24 hours',
          'Thursday: 24 hours',
          'Friday: 24 hours',
          'Saturday: 24 hours',
          'Sunday: 24 hours'
        ],
        accessibility: true,
        amount_left: 50000
      },
      {
        name: 'Capital One ATM - Downtown LA',
        language_list: ['en', 'es'],
        geocode: {
          lat: 34.0522,
          lng: -118.2437
        },
        hours: [
          'Monday: 6:00 AM - 10:00 PM',
          'Tuesday: 6:00 AM - 10:00 PM',
          'Wednesday: 6:00 AM - 10:00 PM',
          'Thursday: 6:00 AM - 10:00 PM',
          'Friday: 6:00 AM - 10:00 PM',
          'Saturday: 8:00 AM - 8:00 PM',
          'Sunday: 8:00 AM - 8:00 PM'
        ],
        accessibility: true,
        amount_left: 35000
      },
      {
        name: 'Capital One ATM - Chicago Loop',
        language_list: ['en'],
        geocode: {
          lat: 41.8781,
          lng: -87.6298
        },
        hours: [
          'Monday: 24 hours',
          'Tuesday: 24 hours',
          'Wednesday: 24 hours',
          'Thursday: 24 hours',
          'Friday: 24 hours',
          'Saturday: 24 hours',
          'Sunday: 24 hours'
        ],
        accessibility: false,
        amount_left: 42000
      }
    ]);

    console.log(`Created ${atms.length} ATMs`);

    // Create sample branches
    const branches = await Branch.insertMany([
      {
        name: 'Capital One Bank - Manhattan',
        hours: [
          'Monday: 9:00 AM - 5:00 PM',
          'Tuesday: 9:00 AM - 5:00 PM',
          'Wednesday: 9:00 AM - 5:00 PM',
          'Thursday: 9:00 AM - 5:00 PM',
          'Friday: 9:00 AM - 6:00 PM',
          'Saturday: 10:00 AM - 2:00 PM',
          'Sunday: Closed'
        ],
        phone_number: '212-555-0100',
        address: {
          street_number: '1000',
          street_name: 'Broadway',
          city: 'New York',
          state: 'NY',
          zip: '10001'
        }
      },
      {
        name: 'Capital One Bank - Santa Monica',
        hours: [
          'Monday: 9:00 AM - 5:00 PM',
          'Tuesday: 9:00 AM - 5:00 PM',
          'Wednesday: 9:00 AM - 5:00 PM',
          'Thursday: 9:00 AM - 5:00 PM',
          'Friday: 9:00 AM - 6:00 PM',
          'Saturday: 10:00 AM - 2:00 PM',
          'Sunday: Closed'
        ],
        phone_number: '310-555-0200',
        address: {
          street_number: '2000',
          street_name: 'Wilshire Blvd',
          city: 'Los Angeles',
          state: 'CA',
          zip: '90403'
        }
      }
    ]);

    console.log(`Created ${branches.length} branches`);

    // Create sample merchants
    const merchants = await Merchant.insertMany([
      {
        name: 'Starbucks Coffee',
        category: 'Food & Drink',
        address: {
          street_number: '100',
          street_name: '5th Ave',
          city: 'New York',
          state: 'NY',
          zip: '10011'
        },
        geocode: {
          lat: 40.7589,
          lng: -73.9851
        }
      },
      {
        name: 'Whole Foods Market',
        category: 'Grocery',
        address: {
          street_number: '200',
          street_name: 'Broadway',
          city: 'New York',
          state: 'NY',
          zip: '10012'
        },
        geocode: {
          lat: 40.7614,
          lng: -73.9776
        }
      },
      {
        name: 'Shell Gas Station',
        category: 'Gas & Automotive',
        address: {
          street_number: '300',
          street_name: 'Highway 1',
          city: 'Los Angeles',
          state: 'CA',
          zip: '90001'
        },
        geocode: {
          lat: 34.0489,
          lng: -118.2467
        }
      }
    ]);

    console.log(`Created ${merchants.length} merchants`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nSample Data Summary:');
    console.log(`- Customers: ${customers.length}`);
    console.log(`- Accounts: ${accounts.length}`);
    console.log(`- ATMs: ${atms.length}`);
    console.log(`- Branches: ${branches.length}`);
    console.log(`- Merchants: ${merchants.length}`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run if called directly
if (require.main === module) {
  seedData();
}

module.exports = seedData;

