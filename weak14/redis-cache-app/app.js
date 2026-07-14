import express from "express"
import { createClient } from "redis"

const client = createClient()

const app = express()
app.listen(3000)

async function start(){
    await client.connect()

    app.get("/",async(req,res)=>{
        const name = await client.get("name")
        res.json({name})
    })

    app.get("/store",async(req,res)=>{
        await client.set("email","fromredis@gmail.com")
        res.send("stored")
    })
}
start()