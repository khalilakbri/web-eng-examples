import express from "express"

const app = express()

app.listen(5000)

app.get("/",(req,res)=>{
    res.send(`<h1>Hello from Server 3</h1>`)
})