const app = require('./app');
const db = require('./models');

const PORT = process.env.PORT || 3000;

// Test database connection and start server
db.sequelize
  .authenticate()
  .then(() => {
    console.log('✅ Database connection established successfully.');
    app.listen(PORT, () => {
      console.log(`🚀 HeartVision API running on http://localhost:${PORT}`);
      console.log(`📄 API Docs: http://localhost:${PORT}/api-docs`);
      console.log(`🔗 Health Check: http://localhost:${PORT}/api/health`);
    });
  })
  .catch((err) => {
    console.error('❌ Unable to connect to the database:', err.message);
    process.exit(1);
  });
