const express = require('express')
const router = express.Router()

const verifyToken = require('../middlewares/auth')

router.get('/profile', verifyToken, (req, res) => {

  res.json({
    name: req.user.name,
    email: req.user.email
  })

})

module.exports = router