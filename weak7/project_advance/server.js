import express from "express"
import mongoose from "mongoose"
import Employee from "./models/Employee.js"
import { body, validationResult } from "express-validator"

const app = express()
app.listen(3000)
app.use(express.json())

// connect to database
mongoose.connect("mongodb://localhost:27017/tue-db")

app.get('/api/v1/employees',async (req,res)=>{
    const employees = await Employee.find()
    res.json(employees)
})

app.get('/api/v2/employees', async (req,res)=>{
    const employees = await Employee.find()
    res.json({
        success:true,
        message:"All employees retreived successfully",
        data:employees
    })
})

// post route to store employee
app.post('/api/v2/employees',
    [
        body('name').notEmpty().withMessage("Name is required"),
        body('email').isEmail().withMessage("Valid email is required"),
        body('age').isInt({min:18}).withMessage("Age is required")
    ],
    async (req,res)=>{
        const errors = validationResult(req)
        if(!errors.isEmpty()){
            return res.json({
                success:false,
                message:"Record is not stored",
                errors: errors.array()
            })
        }

        // now store the records everything is fine
        const employee = new Employee(req.body)
        await employee.save()
        res.status(201).json({
            success:true,
            message:"Employee inserted successfully.",
            data:employee
        })
    }
)



