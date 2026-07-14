import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minLength:3
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    age:{
        type:Number,
        min:18,
        max:65
    },
    role:{
        type:String,
        enum:["admin","user","developer"],
        default:"user"
    }
})

const Employee = mongoose.model("Employee",employeeSchema)
export default Employee