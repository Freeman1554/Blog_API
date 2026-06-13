const Joi = require('joi');

const createArticle = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    content: Joi.string().min(3).max(500).required(),
})

const updateArticleValidator = Joi.object({
    title: Joi.string().min(3).optional(),
    content: Joi.string().min(3).optional(),
    
})

const createComment = Joi.object({
    username: Joi.string().min(3).max(20).optional(),
    comment: Joi.string().min(3).max(40).optional()
})





module.exports = {createArticle, updateArticleValidator, createComment}