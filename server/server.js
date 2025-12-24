// we create http server by using express module (express application internally contains http server)
const exp=require("express")
const app=exp();
require('dotenv').config();//process.env
const mongoose = require("mongoose");
const authorApp = require("./APIs/authorApi");
const userApp = require("./APIs/userApi");
const adminApp = require("./APIs/adminApi");

const port = process.env.PORT || 4000;
 

//db connection

mongoose.connect(process.env.DBURL)
.then(()=>{
    app.listen(port,()=>console.log(`Server listening on port ${port}...`))
    console.log("Database connected successfully");
})
.catch(err=>console.log("Error in DB connection ",err));



//connect API routes

app.use('/user-api',userApp)
app.use('/author-api',authorApp)
app.use('/admin-api',adminApp)


