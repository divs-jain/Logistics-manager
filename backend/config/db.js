const mysql = require("mysql2");
require("dotenv").config();
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  // NEW (added for deployment) - both lines are safe on your PC:
  // - port: cloud databases (Aiven) use a custom port. If DB_PORT is not in .env,
  //   it uses 3306, the normal local MySQL port (same as before).
  port: Number(process.env.DB_PORT) || 3306,
  // - ssl: cloud MySQL requires an encrypted connection. Only turned on when
  //   DB_SSL=true. On your PC DB_SSL is not set, so SSL stays off (same as before).
  ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : undefined,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

pool.on("error", (err) => {
  console.error("Database connection pool error:", err);
});

module.exports = pool.promise();
