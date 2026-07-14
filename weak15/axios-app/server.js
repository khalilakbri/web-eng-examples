import express from "express"
import { api } from "./config/axios.js"

const app = express()
app.listen(3000)
app.use(express.json())

app.get("/users",async(req,res)=>{
    const response = await api.get("/users")

    res.json(response.data)
})

app.post("/users",async(req,res)=>{
    const data = req.body
    const new_user = await api.post('/users',{
        username:data.username,
        email:data.email,
        password:data.password
    })
    res.json(new_user.data)
})