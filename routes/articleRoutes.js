const express = require('express');
const { postArticle, getAllArticle, 
    getArticleById, updateArticleById,
    deleteArticleById, getOneArticle} = require('../controllers/article.controller');
const uploadMiddleware = require('../middlewares/uploadMiddleware.js');
const requireAuth = require('../middlewares/requireAuth.js');


const router = express.Router();



router.post('/articles', requireAuth, uploadMiddleware, postArticle)

router.get('/articles/', getAllArticle)

router.get('/articles/search', getOneArticle)

router.get('/articles/:id', getArticleById)

router.patch('/articles/:id', updateArticleById)

router.delete('/articles/:id', deleteArticleById)


module.exports = router;