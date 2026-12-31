const express = require("express")

const router = express.Router()

const{
    getAllStaff,
    getStaffById,
    createStaff,
    updateStaff,
    updateStaffStatus

}= require("../Controllers/staffController")

router.get("/",getAllStaff);

router.post("/",createStaff);

router.get("/:id",getStaffById);

router.put("/:id",updateStaff);

router.patch("/:id/status",updateStaffStatus);

module.exports = router