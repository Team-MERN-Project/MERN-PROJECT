const express=require("express")
const router = express.Router()

const{login} = require("../Controllers/authController")  //import Controller

router.post("/login",login) //login API

module.exports= router