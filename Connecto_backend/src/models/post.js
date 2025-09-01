const mongoose = require("mongoose");

const postSchema = mongoose.Schema({
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    photourl:{
        type:String,
        required:true
    },
    caption:{
        type:String
    },
    likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now
    },
    comments: [
        {
            text: String,
            commentedBy: {
            _id: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            },
            firstName: String,
            lastName: String
            },
        }
    ]
});

module.exports = mongoose.model("Post",postSchema);