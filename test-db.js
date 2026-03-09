// environment variables
require('dotenv').config();

const { Sequelize } = require('sequelize');

console.log('🔍 Testing Database Connection...');
console.log('Current directory:', process.cwd());
console.log('\n📋 Environment variables:');
console.log('DB_NAME:', process.env.DB_NAME || '❌ NOT FOUND');
console.log('DB_USER:', process.env.DB_USER || '❌ NOT FOUND');
console.log('DB_PASSWORD:', process.env.DB_PASSWORD ? '✓ Set' : '❌ NOT FOUND');
console.log('DB_HOST:', process.env.DB_HOST || '❌ NOT FOUND');

//
const dbName = process.env.DB_NAME || 'taskmaster_db';
const dbUser = process.env.DB_USER || 'postgres';
const dbPassword = process.env.DB_PASSWORD || 'shootzsmash96'; // password
const dbHost = process.env.DB_HOST || 'localhost';

console.log('\n📊 Connection details:');
console.log(`Database: ${dbName}`);
console.log(`User: ${dbUser}`);
console.log(`Host: ${dbHost}`);

const sequelize = new Sequelize(dbName, dbUser, dbPassword, {
    host: dbHost,
    dialect: 'postgres',
    logging: console.log,
    port: 5432
});

async function testConnection() {
    try {
        await sequelize.authenticate();
        console.log('\n✅ SUCCESS! Connected to PostgreSQL!');

        // Try to list databases
        const [results] = await sequelize.query(`
            SELECT datname FROM pg_database 
            WHERE datistemplate = false;
        `);
        console.log('\n📊 Available databases:');
        results.forEach(db => console.log(`   - ${db.datname}`));

    } catch (error) {
        console.error('\n❌ Connection failed!');
        console.error('Error:', error.message);

        if (error.message.includes('password authentication failed')) {
            console.log('\n🔧 FIX: Password is incorrect. Try these common passwords:');
            console.log('   1. "postgres" (default)');
            console.log('   2. "password"');
            console.log('   3. The password you set during installation');
            console.log('\n📝 Update the password in your .env file');
        }

        if (error.message.includes('does not exist')) {
            console.log('\n🔧 FIX: Database does not exist. Create it using:');
            console.log('   1. Open pgAdmin (if installed)');
            console.log('   2. Or run this SQL: CREATE DATABASE taskmaster_db;');
        }

        if (error.message.includes('ECONNREFUSED')) {
            console.log('\n🔧 FIX: PostgreSQL is not running. Start it:');
            console.log('   1. Press Windows key, type "Services"');
            console.log('   2. Find "postgresql" service');
            console.log('   3. Right-click and Start');
        }
    } finally {
        await sequelize.close();
    }
}

testConnection();