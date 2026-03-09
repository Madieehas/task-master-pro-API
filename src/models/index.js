const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = require("./User")(sequelize, DataTypes);
const Task = require("./Task")(sequelize, DataTypes);

// Define associations
User.hasMany(Task, {
    foreignKey: 'userId',
    as: 'tasks',
    onDelete: 'CASCADE'
});

Task.belongsTo(User, {
    foreignKey: 'userId',
    as: 'user'
});

// Simple sync without force or alter first
const syncDatabase = async () => {
    try {
        // Try regular sync first
        await sequelize.sync();
        console.log('✅ Database synced successfully!');
    } catch (error) {
        console.error('❌ Database sync failed:', error.message);
    }
};

syncDatabase();

module.exports = {
    sequelize,
    User,
    Task
};