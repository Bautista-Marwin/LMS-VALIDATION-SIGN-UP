import pool from '../config/db.js';

export const insert = async (user) => {
   const [result] = await pool.query(
        "INSERT INTO user(name, author) VALUES (?,?,?)",
        [user.name, user.email, user.password]
    );

  return result.insertId;
}

export const findUserByEmail = async () => {
   const [rows] = await pool.query("SELECT * FROM user WHERE email = ?",
    [email]
  );
    
  return rows;
}