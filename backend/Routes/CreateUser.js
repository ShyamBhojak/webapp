const express = require('express')
const router = express.Router()
const user = require('../models/User')
const { body, validationResult } = require('express-validator');

router.post("/createuser", async(req,res) => {
    try{
        await user.create({
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
            location: req.body.location
            
        }).then(res.json({success:true}))

    }catch(error){
        console.log("Error: ",error)
        res.json({success:false})
    }
})

router.post("/loginuser", async(req,res) => {
    let email = req.body.email
    try{
        let userData = await user.findOne({email})
        if(!userData){
            return res.status(400).json({errors: "Try logging with correct email"})
        }
        if(req.body.password !== userData.password){
            return res.status(400).json({errors: "Try logging with correct password"})
        }
        return res.json({success:true})
    }catch(error){
        console.log("Error: ",error)
        res.json({success:false})
    }
})

module.exports = router;