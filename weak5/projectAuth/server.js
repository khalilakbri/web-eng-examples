import express from "express"

const app = express()
app.use(express.json())
app.listen(3000)

const logger = (req,res,next)=>{
    console.log(req.path+" Access")
    next()
}

const auth = (req,res,next)=>{
    const username = req.body.username
    const password = req.body.password
    if(username=="admin" && password == "123"){
        next()
    }
    return res.json({message:"Invalid username or password"})
}

app.post("/",auth,(req,res)=>{
    res.json({message:"Sensitive data accessed"})
})

app.get("/",logger,(req,res)=>{
    res.json({message:"all records"})
})