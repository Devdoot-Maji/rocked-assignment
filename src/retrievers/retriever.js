import dbconnection from '../config/db.js';

export const getAllUsers = async () => {
  const [rows] = await dbconnection.query('SELECT * FROM user');
  return rows;
}
