const Joi = require('joi');




const createComment = Joi.object({
    username: Joi.string().min(3).max(20).optional(),
    comment: Joi.string().min(3).max(40).optional(),
    articleId: Joi.string().min(3).max(50).required()
})

const UpdateCreateComment = Joi.object({
    username: Joi.string().min(3).max(20).optional(),
    comment: Joi.string().min(3).max(40).optional(),
    articleId: Joi.string().min(3).max(50)
})



module.exports = {createComment, UpdateCreateComment};