const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({
            success: false,
            error: err.errors.map(e => e.message)
        });
    }

    if (err.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({
            success: false,
            error: 'Email already exists'
        });
    }

    res.status(500).json({
        success: false,
        error: 'Something went wrong!'
    });
};

module.exports = errorHandler;
