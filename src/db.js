import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

/**
 * Create a new database connection.
 */
export async function connectDb() {
    return mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME
    });
}

/**
 * Save parsed log entries to DB.
 * @param {Array} entries Log entries with timestamp, level, message.
 */
export async function saveToDb(entries = []) {
    if (!entries.length) return { message: "No entries to save." };

    const conn = await connectDb();

    const [result] = await conn.query(
        "INSERT INTO logs (timestamp, level, message) VALUES ?",
        [entries.map(e => [e.timestamp, e.level, e.message])]
    );

    await conn.end();
    return { message: `Saved ${result.affectedRows} entries.` };
}
