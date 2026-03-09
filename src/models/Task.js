module.exports = (sequelize, DataTypes) => {
    const Task = sequelize.define("Task", {
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: DataTypes.TEXT,
        status: {
            type: DataTypes.ENUM("pending", "completed"),
            defaultValue: "pending"
        },
        dueDate: DataTypes.DATE
    }, {
        tableName: 'tasks', // Force lowercase table name
        timestamps: true
    });

    return Task;
};