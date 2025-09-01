const express = require("express");
const postRouter = express.Router();
const Post = require('../models/post');
const User = require('../models/user')
const {userAuth} = require('../middlewares/auth');


postRouter.post('/create/post',userAuth,async(req,res)=>{
    try{
        const user = req.user;
        const {photourl,caption}= req.body;

        const post = new Post({
            createdBy:user._id,
            photourl,
            caption
        });

        await post.save();
        res.json({
            message:"post created successfully",
            data:post
        });
    }catch(err){
        res.send(err.message);
    }
});

postRouter.get("/get/my/post",userAuth,async(req,res)=>{
    try{
        const user = req.user;

        const myPosts = await Post.find({
            createdBy:user._id
        }).sort({ createdAt: -1 });
        if(myPosts.length == 0){
            res.send("No post found");
        }
        res.json({
            data:myPosts
        });
    }catch(err){
        res.send(err.message);
    }
});

postRouter.get("/get/feed",userAuth,async(req,res)=>{
    try{
        const posts = await Post.find()
        .populate("createdBy", "firstName lastName") // only fetch firstName & lastName
        .sort({ createdAt: -1 }); // latest first

        const simplifiedPosts = posts.map((post) => ({
        _id: post._id,
        createdById:post.createdBy._id,
        photourl: post.photourl,
        caption: post.caption,
        createdAt: post.createdAt,
        likes:post.likes,
        createdBy: {
            firstName: post.createdBy.firstName,
            lastName: post.createdBy.lastName,
        },
        comments : [post.comments]
        }));

        res.status(200).json(simplifiedPosts);
    }catch(err){
        res.send(err.message);
    }
});

// postRouter.get("/get/:user",userAuth,async(req,res)=>{
//     try{
//         const targetUserId = req.params.user;
//         const user = await User.findById(targetUserId);
//         const userPost = await Post.find({
//             createdBy : targetUserId
//         });

//         if(userPost.length==0){
//             res.send("No post found");
//         }

//         res.json({
//             posts:userPost,
//             user:user
//         });
//     }catch(err){
//         res.send(err.message);
//     }
// });

postRouter.get("/get/:user", userAuth, async (req, res) => {
  try {
    const targetUserId = req.params.user;

    const user = await User.findById(targetUserId).lean();
    const userPost = await Post.find({ createdBy: targetUserId });

    if (!user) {
      return res.status(404).send("User not found");
    }

    // 👇 Add fallback for undefined fields
    const safeUser = {
      ...user,
      followers: user.followers || [],
      following: user.following || [],
      photourl: user.photourl || "",
      bio: user.bio || "",
    };

    res.json({
      posts: userPost || [],
      user: safeUser
    });

  } catch (err) {
    res.status(500).send(err.message);
  }
});

postRouter.post("/like/:postId",userAuth,async(req,res)=>{
    try{
        const user = req.user;
        const postId = req.params.postId;

        const post = await Post.findOne({
            _id:postId
        });

        if(!post){
            res.send("Post not found");
        }

        if(post.likes.includes(user._id)){
            res.send("Already liked a post");
        }else{
        post.likes.push(user._id);

        await post.save();

        res.send(post);
        }
    }catch(err){
        res.send(err.message);
    }
});

postRouter.post("/comment/:postId", userAuth, async (req, res) => {
  try {
    const user = req.user;
    const postId = req.params.postId;
    const { text } = req.body;

    const post = await Post.findOne({ _id: postId });

    if (!post) {
      return res.status(404).json({ message: "No post found" }); // ✅ use return
    }

    const comment = {
      text,
      commentedBy: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName
      }
    };

    post.comments.push(comment);
    await post.save();

    return res.status(201).json({ message: "Comment posted successfully" }); // ✅ good status
  } catch (err) {
    console.error("Comment Error:", err);
    return res.status(500).json({ error: err.message }); // ✅ send status
  }
});


postRouter.get("/get/comments/:postId", userAuth, async (req, res) => {
  try {
    const user = req.user;
    const postId = req.params.postId;

    const post = await Post.findOne({ _id: postId });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const filteredComments = post.comments.map(c => ({
      _id: c._id,
      firstName: c.commentedBy.firstName,
      lastName: c.commentedBy.lastName,
      text: c.text,
      commentedById: c.commentedBy._id
    }));

    res.json({
      postAuthorId: post.createdBy.toString(),
      comments: filteredComments
    });

  } catch (err) {
    console.error("Comment fetch error:", err.message);
    res.status(500).json({ message: err.message });
  }
});


postRouter.get("/get/likes/:postId",userAuth,async(req,res)=>{
    try{
        const postId = req.params.postId;
        const post  = await Post.findOne({
            _id:postId
        });

        const likes = post.likes.length;
        res.send(likes);
    }catch(err){
        res.send(err.message);
    }
});

postRouter.post("/delete/comment/:postId/:commentId",userAuth,async(req,res)=>{
    try{
        const {postId,commentId} = req.params;
        const user = req.user;
        const userId = user._id.toString();
        const post = await Post.findById({
            _id:postId
        });

        if(!post){
            throw new Error("Postb not found");
        }

        const comment = post.comments.id(commentId);
        console.log(comment);

        if(!comment){
            throw new Error("Comment not found");
        }

        const isPostOwner = post.createdBy.toString() === userId;
        const isCommentOwner = comment.commentedBy._id.toString() === userId;

        if (!isPostOwner && !isCommentOwner) {
        return res.status(403).send("Not authorized to delete this comment");
        }

        post.comments.remove(comment); 
        await post.save();

        res.send("Comment deleted");
    }catch(err){
        res.send(err.message);
    }
})

postRouter.post("/delete/post/:postId",userAuth,async(req,res)=>{
    try{
        const postId =  req.params.postId;
        const userId = req.user._id;

        const post = await Post.findById({
            _id:postId
        });

        if(!post){
            throw new Error("Post not found");
        }

        const isPostOwner = post.createdBy.toString() === userId.toString();

        if(!isPostOwner){
            throw new Error("You are not eligible to delete this post");
        }

        await Post.findByIdAndDelete(postId);
        res.status(200).json({ message: "Post deleted successfully" });
    }catch(err){
        res.send(err.message);
    }
})

module.exports = postRouter;