const multer = require('multer');
const upload = require('../database/multer.js');

const uploadMiddleware = (req, res, next) => {

    upload.single("image")(req, res, (err) => {

        if (err instanceof multer.MulterError) {
            return res.status(400).json({
                success: false,
                message: err.message
            });
        }

        if (err) {
            return res.status(400).json({
                success: false,
                message: err.message
            });
        }

        next();
    });

};

module.exports = uploadMiddleware;