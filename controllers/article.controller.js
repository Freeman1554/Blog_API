const mongoose  = require('mongoose');
const articleModel = require('../models/article.model.js');
const {createArticle, updateArticleValidator} = require('../validation/articleValidator.js')


const postArticle = async (req, res, next) => {
    try {
        const{error} = createArticle.validate(req.body);
        if(error)
            return res.status(400).json({message: error.details[0].message});
     
        const articleNew = new articleModel({
            userId: req.user._id,
            title: req.body.title,
            content: req.body.content,
            author: req.user._id,
            image: req.file
                ? `/uploads/${req.file.filename}`
                : null
        });
        await articleNew.save();
        res.status(200).json({message: "Article created", data: articleNew})
    } catch (error) {
        console.error(error)
        next(error)
    }
}

const getAllArticle = async(req, res, next)=> {
    try {
        const filter = {};
        if(req.query.title){
            filter.title = {
                $regex: req.query.title,
                $options: "i"
            } 
        };
        if(req.query.content){
            filter.content = req.query.content
        };
        if(req.query.author){
            filter.author = req.query.author
        }
//PAGINATION EXAMPLE
        const{limit = 10, page = 1} = req.query;
        const skip = (page -1)*limit;

        const allArticles = await articleModel.find(filter)
        .limit(limit)
        .skip(skip)
        .sort({createdAt: -1})
        .populate('author', 'name _id email')

        res.status(200).json({message:"Articles Fetched", data: allArticles})

    } catch (error) {
        console.error(error)
        next(error)
    }
}



const getArticleById = async (req, res, next) => {
    try {
        const{id} = req.params;
        const article1 = await articleModel.findById(id)
        if(!mongoose.Types.ObjectId.isValid(id)) throw new Error(`Invalid ${id}`)
        if(!article1)
            return res.status(404).json("User not found")
        res.status(200).json({message: "article found", data: article1})
    } catch (error) {
        console.error(error)
        next(error)
    }
}

const updateArticleById = async (req, res, next) => {
    try {
        const{error, value} = updateArticleValidator.validate(req.body);
        if(error) return res.status(400).json({error: error[0].message});
        const{id} = req.params
        const updateArticle = await articleModel.findByIdAndUpdate(id, req.body,
             {new: true, runValidators: true},  value)
        if(!updateArticle)
            return res.status(404).json({message: `user with ${id} not found`})
        return res.status(200).json({message:"Article Updated Successfully", data: updateArticle})
    } catch (error) {
        console.error(error)
        next(error)
        
    }
}

const deleteArticleById = async(req, res, next) => {
    try {
        const{id} = req.params;
        const deletedArticle = await articleModel.findByIdAndDelete(id);
        if(!deletedArticle)
            return res.status(404).json({
        message:`User with ${id} not found`
            });
        return res.status(200).json({
            message: "User deleted successfully",
            data:articleModel
        })
    } catch (error) {
        console.error(error)
        next(error)
        
    }
}

const getOneArticle = async(req, res, next)=> {
    try {
        const filter = {};
        if(req.query.title){
            filter.title = {
                $regex: req.query.title,
                $options: "i"
            } 
        };
        if(req.query.content){
            filter.content = req.query.content
        };
        if(req.query.author){
            filter.author = req.query.author
        }
//PAGINATION EXAMPLE
        const{limit = 10, page = 1} = req.query;
        const skip = (page -1)*limit;

        const allArticles = await articleModel.findOne(filter)
        .limit(limit)
        .skip(skip)
        .sort({createdAt: -1})
        res.status(200).json({message:"Articles Fetched", data: allArticles})

    } catch (error) {
        console.error(error)
        next(error)
    }
}

module.exports = {getAllArticle, 
    getArticleById, postArticle, 
    updateArticleById, 
    deleteArticleById,
getOneArticle}