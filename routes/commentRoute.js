const express = require('express');
const {postComment, 
    getComment,
    patchCommentById, 
    deleteCommentById} = require('../controllers/comment.controller.js');

const router = express.Router();

router.post('/comment', postComment)

router.get('/comment', getComment)

router.patch('/comment/:id', patchCommentById)

router.delete('/comment/:id', deleteCommentById)


module.exports = router;