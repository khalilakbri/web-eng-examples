import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    id:{
        type:String,
        required:true
    },
    dept:{
        type:String
    },
    contact:{
        type:String
    }
})

const students = mongoose.model("Student",studentSchema)

export default students