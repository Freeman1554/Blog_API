
const mongoose = require('mongoose');


const articleSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    
    title: {
        type: String,
        required: true,
        minLength: 5,
        maxLength: 100,
        required: true
    },
    content: {
        type: String,
        required: true,
        minLength: 5,
        required: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    image: {
        type: String
    }
}, {timestamps: true}
)
const articleModel = mongoose.model("Article", articleSchema);

module.exports = articleModel;