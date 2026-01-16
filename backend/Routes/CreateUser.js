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

module.exports = router;