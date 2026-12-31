const db= require("../Utils/dbConnection")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const {success,error}=require("../Utils/util")

const login= async(req,res)=>{
    
    const{email,password}=req.body;

    if (!email || ! password){
        return res.status(400).send(
            error("Invalid email or password")
        );
    }

    const sql = "SELECT * FROM users WHERE email=?";
    db.query(sql,[email],(err,result)=>{
        if(err){
            return res.status(500).send(error(err.message));
        }

        if(result.length===0){
            return res.status(401).send(
                error("Invalid email or password")
            );
        }
        const user = result[0];

        if (user.status!== "active"){
            return res.status(403).send(
                error("Your account is inactive")
            );
        }

        bcrypt.compare(password,user.password,(err,ismatch)=>{

            if(err){
                return res.status(500).send(error(err.message));
            }

            if(!ismatch){
               return res.status(401).send(
                error("Invalid email or password")
               ); 
            }

            const token = jwt.sign(
                {
                    user_id: user.user_id,
                    role:user.role
                },
                process.env.JWT_SECRET,
                {expiresIn:"1d"}
            );

            res.send(success({
                token:token,
                user:{
                    user_id:user.user_id,
                    name:user.name,
                    email:user.email,
                    role:user.role
                }
            }));

        });

    });

}

module.exports = {login};