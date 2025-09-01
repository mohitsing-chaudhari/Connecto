const express = require('express');
const { userAuth } = require('../middlewares/auth');
const followRouter = express.Router();
const User = require('../models/user');

followRouter.post('/follow/:userId',userAuth,async(req,res)=>{
    try{
        const user = req.user;
        const targetUserId = req.params.userId;
        if(user._id.toString() == targetUserId){
            res.send("You cant follow yourself");
        }
        const targetUser = await User.findById(targetUserId);

        if(!targetUser){
            res.send("User not found");
        }

        if(targetUser.followers.includes(user._id)){
            res.send("Already following");
        }else{
            targetUser.followers.push(user._id);
            user.following.push(targetUserId);
            await user.save();
            await targetUser.save();
            res.send("followed");
        }
    }catch(err){
        res.send(err.message);
    }
});

followRouter.post('/unfollow/:id', userAuth, async (req, res) => {
  try {
    const currentUserId = req.user._id;        // logged-in user
    const targetUserId = req.params.id;        // the one to unfollow

    if (currentUserId.toString() === targetUserId.toString()) {
      return res.status(400).send("You can't unfollow yourself");
    }

    // Remove from current user's following
    await User.findByIdAndUpdate(currentUserId, {
      $pull: { following: targetUserId }
    });

    // Remove from target user's followers
    await User.findByIdAndUpdate(targetUserId, {
      $pull: { followers: currentUserId }
    });

    res.status(200).json({ message: "Unfollowed successfully" });
  } catch (err) {
    res.status(500).send(err.message);
  }
});
module.exports = followRouter;
