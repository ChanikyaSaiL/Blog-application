const exp = require("express")
const userApp = exp.Router();
const UserAuthor=require("../models/userAuthorModel")


userApp.get("/users",async (req,res)=>{
    // res.send({message:"From user Api"});
    //get user
    let userslist=await UserAuthor.find()
    res.send({message:"users",payload:userslist})
})


module.exports=userApp