const exp = require("express")
const authorApp = exp.Router();


authorApp.get("/",(req,res)=>{
    res.send({message:"From author Api"});
})


module.exports=authorApp