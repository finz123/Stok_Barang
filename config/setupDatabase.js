import mysql from "mysql2";
import dotenv from "dotenv";
dotenv.config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  port: process.env.DB_PORT,
});

connection.connect((err) => {
  if (err) throw err;
  console.log("✅ Connected to MySQL (Laragon)");

  connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`, (err) => {
    if (err) throw err;
    console.log(`📦 Database '${process.env.DB_NAME}' ready!`);

    connection.changeUser({ database: process.env.DB_NAME }, (err) => {
      if (err) throw err;

      const tables = [
        // 1️⃣ Users
        `CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          username VARCHAR(50) UNIQUE,
          password VARCHAR(255),
          role ENUM('admin','staff') DEFAULT 'staff',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,

        // 2️⃣ Items (Data Master)
        `CREATE TABLE IF NOT EXISTS items (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(100),
          quantity INT DEFAULT 0,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,

        // 3️⃣ Produk Masuk
        `CREATE TABLE IF NOT EXISTS produk_masuk (
          id INT AUTO_INCREMENT PRIMARY KEY,
          item_id INT,
          quantity INT,
          tanggal_transaksi DATE,
          user_id INT,
          FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
        )`,

        // 4️⃣ Produk Keluar
        `CREATE TABLE IF NOT EXISTS produk_keluar (
          id INT AUTO_INCREMENT PRIMARY KEY,
          item_id INT,
          quantity INT,
          tanggal_transaksi DATE,
          user_id INT,
          FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
        )`,

        // 5️⃣ Transaksi
        `CREATE TABLE IF NOT EXISTS transaksi (
          id INT AUTO_INCREMENT PRIMARY KEY,
          item_id INT,
          tipe ENUM('masuk','keluar'),
          quantity INT,
          tanggal_transaksi DATE,
          user_id INT,
          FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
        )`
      ];

      tables.forEach((sql) => {
        connection.query(sql, (err) => {
          if (err) console.error("❌ Error creating table:", err);
        });
      });

      console.log("🧱 Semua tabel berhasil dibuat!");
      connection.end();
    });
  });
});
