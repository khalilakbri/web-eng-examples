import express from 'express'

const router = express.Router()

router.get('/',(req,res)=>{
    res.json({message:"List of students"})
})

router.get('/search',(req,res)=>{
    let qs = req.query
    res.json(qs)
})

export default router