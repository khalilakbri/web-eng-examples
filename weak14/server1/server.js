import express from "express"

const app = express()

app.listen(2000)

app.get("/",(req,res)=>{
    res.send(`<h1>Hello from Server 1</h1>`)
})