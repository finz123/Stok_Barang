import db from "../config/db.js";

export const register = (req, res) => {
  const { username, password, role } = req.body;
  const sql = "INSERT INTO users (username, password, role) VALUES (?, ?, ?)";
  db.query(sql, [username, password, role], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "User registered" });
  });
};

export const login = (req, res) => {
  const { username, password } = req.body;
  const sql = "SELECT * FROM users WHERE username=? AND password=?";
  db.query(sql, [username, password], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) return res.status(401).json({ message: "Invalid credentials" });
    res.json({ message: "Login success", user: result[0] });
  });
};
