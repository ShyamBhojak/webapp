const express = require('express')
const router = express.Router()
const user = require('../models/User')
const { body, validationResult } = require('express-validator');
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const jwtSecret = "MernStack"

router.post("/createuser", async(req,res) => {
    const salt = await bcrypt.genSalt(10);
    let passwordHash = await bcrypt.hash(req.body.password,salt)

    try{
        await user.create({
            name: req.body.name,
            email: req.body.email,
            password: passwordHash,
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
        const passwordDecode = await bcrypt.compare(req.body.password, userData.password)
        if(!passwordDecode){
            return res.status(400).json({errors: "Try logging with correct password"})
        }
        const data = {
            user:{
                id:userData.id
            }
        }
        const authToken = jwt.sign(data,jwtSecret)
        return res.json({success:true, authToken:authToken})
    }catch(error){
        console.log("Error: ",error)
        res.json({success:false})
    }
})

module.exports = router;