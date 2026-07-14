import express from "express"

const app = express()

app.listen(4000)

app.get("/",(req,res)=>{
    res.send(`<h1>Hello from Server 2</h1>`)
})