
const mongoose = require('mongoose');


const articleSchema = new mongoose.Schema({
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
        type: String,
        default: "Guest"
    },
    image: {
        type: String
    }
}, {timestamps: true}
)
const articleModel = mongoose.model("Article", articleSchema);

module.exports = articleModel;