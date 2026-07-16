const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
    title: {
        type:string,
        required:true
    },

    content: {
        type:string,
        required:true
    },
    author:String,
    category:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Category"
    },
    date:{
        type:Date,
        default:Date.now
    }
});

module.exports = mongoose.model("Post", PostSchema);