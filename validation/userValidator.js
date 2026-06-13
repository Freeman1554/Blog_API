const Joi = require('joi');

const createUser = Joi.object({
    name: Joi.string().min(2).required(),
    email: Joi.string().email().required(),
    password: Joi.string().required(),
    confirmPassword: Joi.string().required()
});

const loginUser = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(2).required()
})

module.exports = {createUser, loginUser};