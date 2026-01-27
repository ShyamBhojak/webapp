const express = require('express')
const router = express.Router()

router.post('/fooddata', (req,res) => {
    try {
        console.log(global.fooddata)
        res.send([global.fooddata, global.foodcategory])
    } catch (error) {
        console.error(error.message)
        res.send(`Server Error: ${error.message}`)
    }
})

module.exports = router