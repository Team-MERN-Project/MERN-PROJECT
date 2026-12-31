const db = require("../Utils/dbConnection");
const bcrypt= require("bcrypt");
const {success,error }= require("../Utils/util");

//1.
const getAllStaff = (req,res)=>{

    const sql=`SELECT user_id,name,email,phone,designation,role status 
    FROM users
    WHERE role="instructor" `;

db.query(sql,(err,result)=>{

    if(err){
        return res.status(500).send(error(err.message));
    }

    res.send(success,(result));
});

};

//2.

const getStaffById=(req,res)=>{

    const id = req.params.id;

    const sql=` 
        SELECT user_id, name,email,phone,designation,role,status
        FROM users
        WHERE user_id=? AND role = 'instructor`;

    db.query(sql,[id],(err,result)=>{

        if(err){
            return res.status(500).send(error(err.message));
        }
        if(result.length===0){
            return res.send(error("staff not found"));
        }

        res.send(success(result[0]));
    });

};

//3.

const createStaff=(req,res)=>{

    const {name,email,password,phone,designation}=req.body;

    if(!name || !email || !password){
        return res.send(error("Name , email and password is required"));
    }

    bcrypt.hash(password,10,(err,hashPassword)=>{

        if(err){
            return res.send(error(err.message));
        }

        const sql = `
            INSERT INTO users
            (name,email,password,phone,designation,role,status)
            VALUES (?,?,?,?,?,'instructor','active')`;

        const values=[
            name,
            email,
            hashPassword,
            phone || null,
            designation || null
        ];

        db.query(sql,values,(err,result)=>{

            if(err){
                return res.send(error(err.message));
            }
            res.send(success({
                message:"Staff created successfully",
                user_id: result.insertid
            }));
        });
    });
};

//4.

const updateStaff=(req,res)=>{

    const id = req.params.id;

    const{name,email, phone,designation}=req.body;

    if(!name || !email){
        return res.send(error("Name and email are required"));
    }

    const sql =`
        UPDATE users
        SET name =?, email=?,phone=?,designation=?
        WHERE user_id =? AND role ="instructor"`;

        const values =[
            name,
            email,
            phone || null,
            designation || null,
            id
        ];

        db.query(sql,values,(err,result)=>{

            if(err){
                return res.send(error(err.message));
            }

            if(result.affectedRows===0){
                return res.send(error("Staff not found"));
            }

            res.send(success("Staff updated successfully"));
        });
};



//5.

const updateStaffStatus=(req,res)=>{

    const id = req.params.id;
    const {status}=req.body;

    if(!["active","inactive"].includes(status)){
        return res.send(error("Status must be active or inactive"));
    }

    const sql =`
    UPDATE users
    SET status = ?
    WHERE user_id = ? AND role = 'instructor'`;

    db.query(sql,[status,id],(err,result)=>{
        if(err){
            return res.send(error(err.message));
        }

        if(result.affectedRows === 0){
            return res.send(error("Staff not found"));
        }
        res.send(success("Staff status updated successfully"));
    });
};

module.exports={

    getAllStaff,
    getStaffById,
    createStaff,
    updateStaff,
    updateStaffStatus
};
