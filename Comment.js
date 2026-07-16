const mongoose = require("mongoose");

const CommentSchema = new mongoose.Schema({
  postId: {
    type: mongoose.Schema.Types.ObjectId,                                           
    ref: "Post"},
    content: String,
    author: String,
    date:{
        type:Date,
        default:Date.now
    }
});

module.exports = mongoose.model("Comment", CommentSchema);