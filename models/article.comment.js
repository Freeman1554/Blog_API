
const mongoose = require('mongoose');


const commentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },

    articleId: {
        type: String,
        
    },
    //  articleId: {
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: "User",
    //     required: true
    // },
    comment: {
        type: String,
        required: true
    }
}, {timestamps: true}
)
const commentModel = mongoose.model("Comment", commentSchema);

module.exports = commentModel;