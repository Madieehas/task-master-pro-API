require('dotenv').config();
const { Sequelize } = require('sequelize');

console.log('Testing database connection...');
console.log('Password length:', process.env.DB_PASSWORD ? process.env.DB_PASSWORD.length : 'not set');
console.log('Password first character:', process.env.DB_PASSWORD ? process.env.DB_PASSWORD[0] : 'N/A');

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'postgres',
        logging: false
    }
);

async function test() {
    try {
        await sequelize.authenticate();
        console.log('✅ Connection successful!');
    } catch (error) {
        console.error('❌ Connection failed:', error.message);
    }
}

test();