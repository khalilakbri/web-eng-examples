import express from "express"
import helmet from "helmet"
import sanitize from "sanitize-html"
import csurf from "csurf"
import cookieParser from "cookie-parser"
import rateLimit from "express-rate-limit"
import "dotenv/config"

const app = express()
app.listen(process.env.PORT,()=>{
    console.log(`Server is running in port ${process.env.PORT}`)
})
app.use(cookieParser())
app.use(csurf({cookie:true}))

app.get("/",(req,res)=>{
    res.send(`<h1>Welcome to ${process.env.app_name}</h1>`)
})

//helmet add headers for security
app.use(helmet.contentSecurityPolicy({
    directives:{
        defaultSrc:"'self'",
        scriptSrc:"'self'"
    }
})) 

app.get("/user",(req,res)=>{
    const name = sanitize(req.query.name,{allowedTags:["i","em","b"]})
    res.send(`<h1>Welcome ${name}</h1>`)
})

//CSRF: sending request from one site to another site
// prevent using csrf-token
app.get("/csrf-token",(req,res)=>{
    res.json({
        token:req.csrfToken()
    })
})

//express-rate-limit: is a middleware to limit number of request per IP
const rateLimiter = rateLimit({
    windowMs:1*60*1000,
    max:10,
    message:{
        error:"Too many request from this IP, please try after some time."
    }
})
app.use(rateLimiter)
app.get("/login",(req,res)=>{
    res.send("Login form")
})