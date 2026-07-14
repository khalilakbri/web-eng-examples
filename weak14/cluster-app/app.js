import express from "express"
import cluster from "cluster"
import os from "os"

const numCpus = os.cpus().length
console.log(numCpus)

if(cluster.isPrimary){
    for(let i=0;i<numCpus;i++){
        cluster.fork()
    }
}else{
    const app = express()

    app.listen(3000)

    app.get("/",(req,res)=>{
        res.send("Hi")
    })
}

