const express = require("express")

const app = express();

app.listen(3000) //port number

//status code: 200, 201, 404, 500

//METHOD: get,post, delete, put

// app.METHOD('route',HANDLER)
app.get("/",(req,res)=>{
    res.send("Welcome to express")
})

app.get("/user",(req,res)=>{
    // res.sendStatus(500)
    res.send("List of user")
})

app.get("/student",(req,res)=>{
    res.json({name:"Ahmad",id:"202-23231"})
})


