import express from "express"
import mongoose from "mongoose"
import Employee from "./models/Employee.js"

const app = express()
app.listen(3000)

mongoose.connect("mongodb://localhost:27017/tue-db")

app.get("/api/v1/employees",async(req,res)=>{
    const emps = await Employee.find()
    res.json({
        success:true,
        message:"All employees",
        data:emps
    })
})

//filtering
app.get("/api/v2/employees",async (req,res)=>{
    const {name,age,role}=req.query
    let filter = {}
    if(name){
        filter.name={$regex:name,$options:"i"}
    }
    if(age){
        filter.age = {$gte:age}
    }
    if(role){
        filter.role=role
    }

    const emps = await Employee.find(filter)
    res.json({
        success:true,
        message:"Filter employees",
        data:emps
    })
})

//Pagination
app.get("/api/v3/employees",async(req,res)=>{
    let page = Number(req.query.page) || 1
    let limit = Number(req.query.limit) || 10

    let skip = (page-1)*limit

    const emps = await Employee.find().
                                skip(skip).
                                limit(limit)
    
    res.json({
        success:true,
        message:"Paginated employees",
        page:page,
        limit:limit,
        data:emps
    })
})

app.get("/api/v4/employees",async(req,res)=>{
    const age = Number(req.query.age) || 1

    const emps = await Employee.find().sort({age:age})
    res.json({
        success:true,
        message:"Sorted employees",
        data:emps
    })
})