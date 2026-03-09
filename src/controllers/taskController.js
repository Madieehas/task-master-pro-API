const { Task, User } = require('../models');

// @desc    Create a new task
// @route   POST /tasks
exports.createTask = async (req, res, next) => {
    try {
        const { title, description, dueDate, userId } = req.body;

        // Validation
        if (!title || !userId) {
            return res.status(400).json({
                success: false,
                error: 'Please provide title and userId'
            });
        }

        // Check if user exists
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        const task = await Task.create({
            title,
            description,
            dueDate,
            userId,
            status: 'pending'
        });

        // Fetch task with user data
        const createdTask = await Task.findByPk(task.id, {
            include: [{
                model: User,
                as: 'User',
                attributes: ['id', 'name', 'email']
            }]
        });

        res.status(201).json({
            success: true,
            data: createdTask
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all tasks
// @route   GET /tasks
exports.getAllTasks = async (req, res, next) => {
    try {
        const tasks = await Task.findAll({
            include: [{
                model: User,
                as: 'User',
                attributes: ['id', 'name', 'email']
            }],
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get task by ID
// @route   GET /tasks/:id
exports.getTaskById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const task = await Task.findByPk(id, {
            include: [{
                model: User,
                as: 'User',
                attributes: ['id', 'name', 'email']
            }]
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update task
// @route   PUT /tasks/:id
exports.updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, description, status, dueDate } = req.body;

        const task = await Task.findByPk(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }

        await task.update({
            title: title || task.title,
            description: description || task.description,
            status: status || task.status,
            dueDate: dueDate || task.dueDate
        });

        // Fetch updated task with user data
        const updatedTask = await Task.findByPk(id, {
            include: [{
                model: User,
                as: 'User',
                attributes: ['id', 'name', 'email']
            }]
        });

        res.status(200).json({
            success: true,
            data: updatedTask
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete task
// @route   DELETE /tasks/:id
exports.deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        const task = await Task.findByPk(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }

        await task.destroy();

        res.status(200).json({
            success: true,
            message: 'Task deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
