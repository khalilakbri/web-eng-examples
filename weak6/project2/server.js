import express from "express"
import passport from "passport"
import { Strategy as LocalStrategy } from "passport-local"
import session from "express-session"
import User from './models/User.js'
import mongoose from "mongoose"

const app = express()
app.listen(3000)
app.use(express.json()) // use when getting data from body
app.use(express.urlencoded({extended:true})) // use when getting data from HTML

mongoose.connect("mongodb://localhost:27017/tue-db")

app.use(session({
    secret:"123",
    resave:false,
    saveUninitialized:false
}))

//1. initialize
app.use(passport.initialize())
app.use(passport.session())

//2. create strategy
passport.use(new LocalStrategy(
    function(username,password,done){
        if(username=="ali" && password=="abc"){
            done(null,{id:20,name:"Ali"})
        }else{
            done(null,false,{message:"Invalid credentials"})
        }
    }
))

//3. serialize and descerialize user:
// store only id in session
passport.serializeUser((user,done)=>{
    done(null,user.id)
})

// recover the full user object
passport.deserializeUser((id,done)=>{
    // fetch user data from database
    const user = {id:20,name:"Ali"}
    done(null,user)
})

//4. using for authentication
app.post("/login",passport.authenticate('local',{
    successRedirect:"/dashboard",
    failureRedirect:"/login"
}))

app.get("/login",(req,res)=>{
    res.send(`
        <form action="/login" method="post">
            <input type="text" name="username"><br>
            <input type="password" name="password"><br>
            <input type="submit">
        </form>
        `)
})

app.get("/dashboard",(req,res)=>{
    if(!req.isAuthenticated()){
        return res.send(`<h1>You can not access please login</h1>`)
    }
    res.send(`<h1>Welcome ${req.user.name}</h1>`)
})


app.get("/register",(req,res)=>{
    res.send(`
        <div>
            <h1>Registerration  form</h1>
            <form action="/register" method="post">
                <input type="text" name="name"><br>
                <input type="email" name="email"><br>
                <input type="password" name="password"><br>

                <input type="submit">
            </form>
        </div>
        `)
})

app.post("/register", async(req,res)=>{
    const newUser = new User(req.body)
    await newUser.save()
    res.redirect('/register')
})
