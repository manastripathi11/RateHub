require('dotenv').config();
const { User, sequelize } = require('./src/models');
const bcrypt = require('bcrypt');

async function createAdmin() {
  try {
    await sequelize.authenticate();
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      console.log('Error: Please provide ADMIN_EMAIL and ADMIN_PASSWORD in your .env file');
      process.exit(1);
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    await User.findOrCreate({
      where: { email: adminEmail },
      defaults: {
        name: 'System Administrator Account',
        email: adminEmail,
        password: hashedPassword,
        address: 'Admin Head Office',
        role: 'admin'
      }
    });
    console.log('Admin user created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
}

createAdmin();
