const mongoose = require('mongoose')
const commentModel = require('../models/article.comment.js');
const {createComment, UpdateCreateComment} = require('../validation/commentValidator.js')


const postComment = async (req, res, next) => {
    try {
        const{error} = createComment.validate(req.body)
        if(error) 
            return res.status(400).json({error: error.details[0].message});
        const comment = new commentModel(
            {
                comment: req.body.comment,
                userId: req.user._id
                
            });
        await comment.save();
        return res.status(200).json({message: "Comment Saved", data: comment})
    } catch (error) {
        console.error(error)
        next(error)
    }
}

const getComment = async (req, res, next) => {
    try {
        const filter = {};
        if(req.query.username){
            filter.username = {
                $regex: req.query.username,
                $option: "i"
            }
        }
        if(req.query.comment){
            filter.comment = {
                $regex: req.query.comment,
                $option: "i"
            }
        }
        if(req.query.articleId){
            filter.articleId = req.query.articleId
        }
        const{page = 1, limit = 10} = req.query;
        const skip = (page - 1)*limit
        const comments = await commentModel.find(filter)
        .skip(skip)
        .limit(limit)
        .sort({createdAt: -1})
        if(!comments) return res.status(404).json("No record found");
        return res.status(200).json({message:"Comment Fetched", data: comments})
    } catch (error) {
        console.error(error)
        next(error)
    }
}

const patchCommentById = async (req, res, next) => {
    try {
        const{id} = req.params;
        const{error} = UpdateCreateComment.validate(req.body)
        if(error) return res.status(400).json({error: error.details[0].message})
        const updatecomment = await commentModel.findByIdAndUpdate(id, req.body, {new: true, 
    runValidators: true})
        if(!updatecomment) return res.status(404).json("Invalid ID")
            return res.status(200).json({message: "Comment Updated", data: updatecomment})        
    } catch (error) {
        console.error(error)
        next(error)
    }
}

const deleteCommentById = async (req, res, next) => {
    try {
        const{id} = req.params;
        const deletecomment = await commentModel.findByIdAndDelete(id);
        //const comment = deletecomment.length
        if(!deletecomment) return res.status(404).json({error: error.details[0].message})
            return res.status(200).json({message: "Comment Deteleted Successfully"})
    } catch (error) {
        console.error(error)
        next(error)   
    }
}

module.exports = {postComment, 
    getComment, 
    patchCommentById,
    deleteCommentById}

