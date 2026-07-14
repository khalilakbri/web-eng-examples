import express from "express"
import userRouter from './routes/users.js'

const app = express()
app.use(express.json())
app.use("/user",userRouter)

app.listen(3000)


// Route
app.get('/',(req,res)=>{
    res.send("Hi")
})