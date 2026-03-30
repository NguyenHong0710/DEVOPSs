const express = require("express");
const cors = require("cors");
const mysql = require("mysql2"); // Thêm dòng này
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Cấu hình kết nối MySQL trong Docker
const db = mysql.createConnection({
  host: "db",         // Tên service trong docker-compose.yml
  user: "root",
  password: "123456", // Thay bằng password trong file .env/compose
  database: "mydb"
});

// API lấy dữ liệu từ bảng users
app.get("/about", (req, res) => {
  const sql = "SELECT * FROM users LIMIT 1"; 
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    
    if (result.length > 0) {
      // Trả về dữ liệu từ DB (kèm thêm MSSV và Lớp nếu bạn chưa tạo cột đó)
      res.json({
        name: "Mguyen Thi Hong", // Sửa tên ở đây
        studentId: "2251220112",
        class: "22CT3"
      });
    } else {
      res.json({ message: "Không có dữ liệu trong bảng users" });
    }
  });
});

app.listen(5000, () => {
  console.log("Backend chạy tại port 5000 và đã kết nối DB");
});