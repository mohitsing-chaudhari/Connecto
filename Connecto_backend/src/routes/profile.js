const express = require("express")
const profileRouter = express.Router();
const User = require('../models/user');
const {userAuth} = require('../middlewares/auth')


profileRouter.get('/profile/view',userAuth,async(req,res)=>{
    try{
        const user = req.user;
        res.json({
            data:user
        });
    }catch(err){
        res.send(err.message);
    }
});


profileRouter.patch('/profile/edit',userAuth,async(req,res)=>{
    try{
        if(req.body.email){
            return res.send("Email cant be updated");
        }
        const user = req.user;
        Object.keys(req.body).forEach((key)=>{user[key]=req.body[key]});
        await user.save();
        res.json({
            message:"Profile updated",
            data:user
        });
    }catch(err){
        res.send(err.message)
    }
});


profileRouter.get('/profile/get/:option',userAuth,async(req,res)=>{
    try{
        const user = req.user;
        const option = req.params.option;
        const allowedOption = ["following","followers"];
        if(!allowedOption.includes(option)){
            throw new Error("invalid status");
        }
       await user.populate(option,"firstName lastName photourl bio"); 

       res.status(200).json({ [option]: user[option] });
    }catch(err){
        res.send(err.message);
    }
})


profileRouter.get("/search/users", userAuth, async (req, res) => {
  try {
    const searchQuery = req.query.q;

    if (!searchQuery) return res.json([]);

    const users = await User.find({
      $or: [
        { firstName: { $regex: searchQuery, $options: "i" } },
        { lastName: { $regex: searchQuery, $options: "i" } },
      ],
    }).select("_id firstName lastName photourl");

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




module.exports = profileRouter;