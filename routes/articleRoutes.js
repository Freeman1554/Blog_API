const express = require('express');
const { postArticle, getAllArticle, 
    getArticleById, updateArticleById,
    deleteArticleById, getOneArticle} = require('../controllers/article.controller');
const uploadMiddleware = require('../middlewares/uploadMiddleware.js');
const requireAuth = require('../middlewares/requireAuth.js');


const router = express.Router();



router.post('/articles', uploadMiddleware, requireAuth, postArticle)

router.get('/articles/', requireAuth, getAllArticle)

router.get('/articles/search', requireAuth, getOneArticle)

router.get('/articles/:id', requireAuth, getArticleById)

router.patch('/articles/:id', updateArticleById)

router.delete('/articles/:id', deleteArticleById)


module.exports = router;