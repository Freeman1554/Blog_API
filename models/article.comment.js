
const mongoose = require('mongoose');


const commentSchema = new mongoose.Schema({
    articleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Article",
        required: true
    },
     username: {
        type: String,
        default: "Anonymous"
    },
    comment: {
        type: String,
        required: true
    }
}, {timestamps: true}
)
const commentModel = mongoose.model("Comment", commentSchema);

module.exports = commentModel;