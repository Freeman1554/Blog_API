const jwt = require('jsonwebtoken');
const UserModel = require('../models/user.model');

const requireAuth = async(req, res, next) => {
    try {
        const authHeader = req.header('Authorization');
    if(!authHeader || !authHeader.startsWith('Bearer'))
    return res.status(401).json({error: "Access denied, no token"});
    
    const token = authHeader.replace('Bearer ', '');
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    
    //Ensure user still exist even if token is valid
    const user = await UserModel.findById(payload.userId)
    
    if(!user)
        return res.status(404).json({message: "User not found"})

    req.user = user // now every route knows who logged in
    next();
    } catch (error) {
        res.status(401).json({error: "Invalid or expired token"})
    } 
}

module.exports = requireAuth;