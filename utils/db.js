const mysql = require('mysql2');
const fs = require('fs');

const caPath = '/etc/ssl/cert.pem';
const sslConfig = process.env.DB_SSL === 'true'
  ? {
      minVersion: 'TLSv1.2',
      rejectUnauthorized: true,
      ...(fs.existsSync(caPath) ? { ca: fs.readFileSync(caPath) } : {}),
    }
  : undefined;

export const mysqlPool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'u6609081_watches',
  port: Number(process.env.DB_PORT || 3306),
  waitForConnections: true,
  connectionLimit: 10,
  ssl: sslConfig,
});