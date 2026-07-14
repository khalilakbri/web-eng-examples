import fs from "fs"
import csvParser from "csv-parser"

let count = 0
fs.createReadStream("./students.csv")
    .pipe(csvParser())
    .on("data",(row)=>{
        count++
        console.log(row)
    })
    .on("end",()=>{
        console.log("Total: "+count)
    })