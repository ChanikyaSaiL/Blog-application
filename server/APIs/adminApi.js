const exp = require("express")
const adminApp = exp.Router();


adminApp.get("/",(req,res)=>{
    res.send({message:"From admin Api"});
})


module.exports=adminApp