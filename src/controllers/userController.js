const { User, Task } = require('../models');

// @desc    Create a new user
// @route   POST /users
exports.createUser = async (req, res, next) => {
    try {
        const { name, email } = req.body;

        // Validation
        if (!name || !email) {
            return res.status(400).json({
                success: false,
                error: 'Please provide name and email'
            });
        }

        const user = await User.create({ name, email });

        res.status(201).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all users
// @route   GET /users
exports.getAllUsers = async (req, res, next) => {
    try {
        const users = await User.findAll({
            include: [{
                model: Task,
                as: 'Tasks',
                attributes: ['id', 'title', 'status', 'dueDate']
            }]
        });

        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get user by ID
// @route   GET /users/:id
exports.getUserById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id, {
            include: [{
                model: Task,
                as: 'Tasks'
            }]
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete user by ID
// @route   DELETE /users/:id
exports.deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        await user.destroy(); // This will cascade delete tasks

        res.status(200).json({
            success: true,
            message: 'User and associated tasks deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
