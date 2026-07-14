import express from 'express';

const app = express()
app.listen(3000)

// set ejs as view engine
app.set("view engine","ejs")

app.get("/",(req,res)=>{
    const products = [
        {name:"Keyboard", price:590},
        {name:"Wireless mouse",price:430},
        {name:"Latop", price:25000}
    ]
    res.render("index",{products})
})

app.get('/about',(req,res)=>{
    res.render("about")
})

app.get("/contact",(req,res)=>{
    const phone = "+93888888"
    res.render('contact',{phone})
})