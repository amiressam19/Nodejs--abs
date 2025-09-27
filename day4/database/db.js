import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '123',
  database: 'lab4'
});

// module.exports = pool;
export default pool;
