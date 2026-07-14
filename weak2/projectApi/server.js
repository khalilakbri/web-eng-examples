import express from "express"
import userRouter from './routes/users.js'
import studentRouter from './routes/students.js'

const app = express()
app.use(express.json())

app.use("/user",userRouter)
app.use('/student',studentRouter)

app.listen(2000);

app.get('/',(req,res)=>{
    res.send("Welcome")
})