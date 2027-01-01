
const db = require("../Utils/dbConnection")
const bcrypt = require("bcrypt")

const {
    success,
    AppError,
    isValidEmail,
    isPositiveInteger
} = require("../Utils/util")

// Add Staff
async function addStaff(req, res) {

    const {
        name,
        email,
        password,
        phone,
        designation
    } = req.body

    if (!name || !email || !password || !phone || !designation) {
        throw new AppError("All staff details are required", 400)
    }

    if (!isValidEmail(email)) {
        throw new AppError("Enter a valid email address", 400)
    }

    if (password.length < 8) {
        throw new AppError("Password must contain at least 8 characters", 400)
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const [result] = await db.execute(
        `INSERT INTO users
         (name, email, password, phone, designation, role, status)
         VALUES (?, ?, ?, ?, ?, 'staff', 'active')`,
        [
            name.trim(),
            email.trim().toLowerCase(),
            hashedPassword,
            phone.trim(),
            designation.trim()
        ]
    )

    res.status(201).json(
        success({
            staffId: result.insertId
        }, "Staff added successfully")
    )
}


// Get All Staff
async function getAllStaff(req, res) {

    const [staff] = await db.execute(
        `SELECT user_id, name, email, phone, designation, role, status
         FROM users
         WHERE role = 'staff'
         ORDER BY user_id DESC`
    )

    res.status(200).json(
        success(staff, "Staff records fetched successfully")
    )
}


// Get Staff By ID
async function getStaffById(req, res) {

    const { staffId } = req.params

    if (!isPositiveInteger(staffId)) {
        throw new AppError("Invalid staff ID", 400)
    }

    const [staff] = await db.execute(
        `SELECT user_id, name, email, phone, designation, role, status
         FROM users
         WHERE user_id = ? AND role = 'staff'`,
        [staffId]
    )

    if (staff.length === 0) {
        throw new AppError("Staff member not found", 404)
    }

    res.status(200).json(
        success(staff[0], "Staff details fetched successfully")
    )
}


// Update Staff
async function updateStaff(req, res) {

    const { staffId } = req.params

    const {
        name,
        email,
        phone,
        designation
    } = req.body

    if (!isPositiveInteger(staffId)) {
        throw new AppError("Invalid staff ID", 400)
    }

    if (!name || !email || !phone || !designation) {
        throw new AppError("All staff details are required", 400)
    }

    if (!isValidEmail(email)) {
        throw new AppError("Enter a valid email address", 400)
    }

    const [result] = await db.execute(
        `UPDATE users
         SET name = ?, email = ?, phone = ?, designation = ?
         WHERE user_id = ? AND role = 'staff'`,
        [
            name.trim(),
            email.trim().toLowerCase(),
            phone.trim(),
            designation.trim(),
            staffId
        ]
    )

    if (result.affectedRows === 0) {
        throw new AppError("Staff member not found", 404)
    }

    res.status(200).json(
        success(null, "Staff details updated successfully")
    )
}


// Deactivate Staff
async function deactivateStaff(req, res) {

    const { staffId } = req.params

    if (!isPositiveInteger(staffId)) {
        throw new AppError("Invalid staff ID", 400)
    }

    const [result] = await db.execute(
        `UPDATE users
         SET status = 'inactive'
         WHERE user_id = ? AND role = 'staff'`,
        [staffId]
    )

    if (result.affectedRows === 0) {
        throw new AppError("Staff member not found", 404)
    }

    res.status(200).json(
        success(null, "Staff deactivated successfully")
    )
}


// Activate Staff
async function activateStaff(req, res) {

    const { staffId } = req.params

    if (!isPositiveInteger(staffId)) {
        throw new AppError("Invalid staff ID", 400)
    }

    const [result] = await db.execute(
        `UPDATE users
         SET status = 'active'
         WHERE user_id = ? AND role = 'staff'`,
        [staffId]
    )

    if (result.affectedRows === 0) {
        throw new AppError("Staff member not found", 404)
    }

    res.status(200).json(
        success(null, "Staff activated successfully")
    )
}


module.exports = {
    addStaff,
    getAllStaff,
    getStaffById,
    updateStaff,
    deactivateStaff,
    activateStaff
}
