const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'mysql-18b8a6f1-tsubanekg-4c84.i.aivencloud.com',
  port: 12328,
  user: 'avnadmin',
  password: 'AVNS_xk-OJR4xD2Ciir3yrUZ',
  database: 'defaultdb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ssl: {
    rejectUnauthorized: false
  }
});

module.exports = pool.promise();
