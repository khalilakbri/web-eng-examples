import fs from "fs"

const rs = fs.createReadStream("./user.txt",{highWaterMark:10})

rs.on("data",(chunk)=>{
    console.log("New chunk: "+chunk)
})

rs.on("end",()=>{
    console.log("Finished")
})