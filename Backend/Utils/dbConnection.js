const mysql = require('mysql2/promise')

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnection: true,
    allowPublicKeyRetrieval: true,
})

db.getConnection((err, connection) => {
    if (err) {
        console.log("Database connection failed:", err.message);
    } else {
        console.log("Database connected successfully");
        connection.release();
    }
});

module.exports = db