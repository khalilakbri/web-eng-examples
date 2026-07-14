import express from 'express'

const router = express.Router()

let users = [
    {id:1,name:"Ali",role:"admin"},
    {id:2,name:"Ahmad",role:"hr"},
    {id:3,name:"Belal",role:"cashier"}
]
 
router.get("/",(req,res)=>{
    res.json(users)
})

router.post('/',(req,res)=>{
    const new_user = {
        id:req.body.id,
        name:req.body.name,
        role:req.body.role
    }
    users.push(new_user)
    res.status(201).json(new_user)
})

router.get('/:id',(req,res)=>{
    const id = req.params.id
    const find_user = users.find(x=>x.id===Number(id));
    if(!find_user){
        res.status(404).json({message:"user not found"})
    }
    res.json(find_user)
})

export default router