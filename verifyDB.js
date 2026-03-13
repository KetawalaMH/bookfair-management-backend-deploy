const { sequelize, connectDB } = require('./config/db');

(async () => {
  try {
    await connectDB();
    console.log('Verification: MySQL connection successful!');
    process.exit(0);
  } catch (err) {
    console.error('Verification: MySQL connection failed:', err.message);
    process.exit(1);
  }
})();
