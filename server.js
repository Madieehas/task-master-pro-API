const app = require('./src/app');
const { sequelize } = require('./models'); // Loads your starter code models

const PORT = process.env.PORT || 3000;

// Test DB connection and start server
async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('✅ Database connection established successfully.');

        app.listen(PORT, () => {
            console.log(`🚀 Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('❌ Unable to connect to the database:', error);
    }
}

startServer();