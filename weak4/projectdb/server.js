import express from "express"
import Student from './models/Student.js'
import mongoose from "mongoose"

const app = express()
app.use(express.json())

app.listen(3000)

app.get('/',(req,res)=>{
    res.send("Hi")
})

//mongodb://localhost:27017/
mongoose.connect("mongodb://localhost:27017/tue-db")
    .then(()=>console.log("DB connected"))
    .catch(()=>console.log("DB error"))

//post route to store new document
app.post('/student',async (req,res)=>{
    const student = new Student(req.body)
    await student.save()
    res.json(student)
})

//get method to retreive all document
app.get('/student', async (req,res)=>{
    const students = await Student.find()
    res.json(students)
})

app.get('/student/:id', async (req,res)=>{
    const student = await Student.findById(req.params.id)
    res.json(student)
})

// delete
app.delete("/student/:id", async (req,res)=>{
    const deleteStudent = await Student.findByIdAndDelete(req.params.id)
    return res.json(deleteStudent)
})

//update
app.put("/student/:id", async (req,res)=>{
    const updatedStudent = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        {returnDocument:"after"}
    )
    res.json(updatedStudent)
})

