import express from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const app = express()
app.use(express.json())
app.listen(3000)

app.get("/", async (req,res)=>{
    let password = "abc123"
    let hashPass = await bcrypt.hash(password,10);
    
    let match = await bcrypt.compare(password,hashPass)
    // res.send(hashPass)
    if(match){
        res.json({message:"Welcome"})
    }else{
        res.json({message:"Invalid pass"})
    }
    // res.json({pass:hashPass})
})


// jsonwebtoken: authentication
// sign, verify
let secret = "mysecret123"
app.post("/login",(req,res)=>{
    const {username,password} = req.body
    if(username=="ali" && password=="123"){
        let user = {id:1,name:"Ali"}
        let token = jwt.sign(user,secret,{expiresIn:"1h"})
        res.json({token:token})
    }
    res.json({message:"invalid"})
})

const authentication = (req,res,next)=>{
    let token = req.headers.authorization
    if(!token){
        return res.json({message:"Invalid token"})
    }
    let actoken = token.split(" ")[1]
    let decoded = jwt.verify(actoken,secret)
    req.user = decoded
    console.log(token)
    next()
}

app.get("/dashboard",authentication,(req,res)=>{
    res.send(req.user.name+"! This is dashboard only authenticated user can see");
})

