const UserModel = require('../models/user.model.js')
const {createUser, loginUser} = require('../validation/userValidator.js')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')

const registerUser = async(req, res, next) => {
    try {
        const{error} = createUser.validate(req.body)
        if(error) return res.status(400).json({error: error.details[0].message});
        
        const{name, email, password, confirmPassword} = req.body;
        
        const existingUser = await UserModel.findOne({email})
        if(existingUser)
            return res.status(400).json({message: "User already exist"})

        const salt = await bcrypt.genSalt(12);
        const hashed = await bcrypt.hash(password, salt);

        if(password !== confirmPassword)
            return res.status(404).json("Password Does not match")

        const user = await UserModel.create({
            name: name,
            email: email,
            password: hashed,
            
        })

            return res.status(200).json({messgae: "User registed successfully", user})

    } catch (error) {
        next(error)
    }
};

const login = async (req, res, next) => {
    try {
        const{error} = loginUser.validate(req.body)
        if(error) return res.status(400).json({error: error.details[0].message})

            const{email, password} = req.body;
            const user = await UserModel.findOne({email: email})
            // console.log(user)
            if(!user)
                return res.status(404).json({message: "User does not exist"})

            // console.log("password:", password);
            // console.log("user:", user);
            // console.log("user.password:", user?.password);
            
            const isMatch = await bcrypt.compare(password, user.password);
            if(!isMatch) throw new Error("Invalid Credentials")

                const token = jwt.sign(
                    { userId: user._id, name: user.name}, //payload
                    process.env.JWT_SECRET, //secret
                    {expiresIn: '7d'} //options
                )

                const resUser = {
                    name: user.name,
                    email: user.email,
                    _id: user._id
                }

                return res.status(200).json({message: "User logged in successfully", 
                    user: resUser, token})

    } catch (error) {
        next(error)   
    }
}

module.exports = {registerUser, login}