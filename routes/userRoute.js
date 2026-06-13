const express = require('express');
const { registerUser, login } = require('../controllers/user.controller');

const router = express.Router()

router.post("/auth/sign-up", registerUser)
router.post("/auth/login", login)


module.exports = router;