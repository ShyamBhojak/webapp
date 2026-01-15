const express = require('express')
const router = express.Router()
const user = require('../models/User')

router.post("/createuser", async(req,res) => {
    try{
        await user.create({
            name:req.body.name,
            password:req.body.password,
            location:req.body.location,
            email:req.body.email
        })
        res.json({success:true})

    }catch(error){
        console.log("Error: ",error)
        res.json({success:false})
    }
})

module.exports = router;