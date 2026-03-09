const { Sequelize } = require('sequelize');
require('dotenv').config();

async function checkPostgreSQL() {
    console.log('🔍 Checking PostgreSQL connection...');

    // Try to connect without specifying a database first
    const sequelize = new Sequelize(
        'postgres', // default database
        'postgres', // default user
        'postgres', // change this to your password
        {
            host: 'localhost',
            dialect: 'postgres',
            logging: false
        }
    );

    try {
        await sequelize.authenticate();
        console.log('✅ SUCCESS: PostgreSQL is running!');

        // Check if our database exists
        const [results] = await sequelize.query(
            "SELECT datname FROM pg_database WHERE datname = 'taskmaster_db';"
        );

        if (results.length > 0) {
            console.log('✅ Database "taskmaster_db" already exists');
        } else {
            console.log('📌 Database "taskmaster_db" does not exist');

            // Create the database
            await sequelize.query('CREATE DATABASE taskmaster_db;');
            console.log('✅ Database "taskmaster_db" created successfully!');
        }

    } catch (error) {
        console.error('❌ ERROR: Cannot connect to PostgreSQL');
        console.error('Make sure PostgreSQL is:');
        console.error('1. Installed');
        console.error('2. Running as a service');
        console.error('3. Using correct username/password');
        console.error('\nError details:', error.message);
    } finally {
        await sequelize.close();
    }
}

checkPostgreSQL();