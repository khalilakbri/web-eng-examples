import express from "express"

const app = express()
app.listen(3000)
app.use(express.json())

app.get("/api/employees",(req,res)=>{
    res.status(200).json({data:"All employees"})
})

app.post("/api/employees",(req,res)=>{
    const data = req.body
    if(!data){
        throw new Error("Provide data")
    }
    console.log(data)
    // save records
    res.status(201).json({message:"Saved.",data})
})

export default app