import express from "express"
const router = express.Router()

let users = [
    {id:1,name:"Ahmad",dept:"BCS",gender:"male"},
    {id:2,name:"Mansoor",dept:"BBA"},
    {id:3,name:"ALi",dept:"BCS"}
]

router.get('/',(req,res)=>{
    res.json(users)
})

router.put('/:id',(req,res)=>{
    const id = req.params.id
    let find_user = users.find(x=>x.id===Number(id));
    if(!find_user){
       return  res.status(404).json({message:"Not found"})
    }
    find_user.name = req.body.name
    find_user.dept = req.body.dept
    res.json(find_user)
})

export default router

