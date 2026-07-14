import express from 'express';
import session from 'express-session';
import cookieParser from 'cookie-parser';

const app = express()
app.listen(3000)

app.use(cookieParser()) // it will start the cookie

app.get("/set",(req,res)=>{
    res.cookie("name","Ahmad")
    res.send("Cookie is set")
})

app.get("/get",(req,res)=>{
    const name = req.cookies.name
    res.send("Welcome "+name)
})

// use session middleware to start session
app.use(session({
    secret:"123",
    resave:false,
    saveUninitialized:false
}))

app.get("/set-session",(req,res)=>{
    req.session.user = {id:50}
    res.send("Session is set")
})

app.get("/get-session",(req,res)=>{
    const user = req.session.user
    res.json({message:"Session is get",user})
})