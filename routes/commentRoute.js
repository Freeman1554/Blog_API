const express = require('express');
const {postComment, 
    getComment,
    patchCommentById, 
    deleteCommentById} = require('../controllers/comment.controller.js');
const requireAuth = require('../middlewares/requireAuth.js');

const router = express.Router();

router.post('/comment', requireAuth, postComment)

router.get('/comment', requireAuth, getComment)

router.patch('/comment/:id', patchCommentById)

router.delete('/comment/:id', deleteCommentById)


module.exports = router;