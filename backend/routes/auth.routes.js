import express from "express";
import db from "../config/db.js";

const router = express.Router();

// Register
router.post("/register", (req, res) => {
    const { name, email, password } = req.body;

    db.query(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        [name, email, password],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "User registered" });
        }
    );
});

// Login
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email = ? AND password = ?",
        [email, password],
        (err, results) => {
            if (err) return res.status(500).json(err);
            if (results.length === 0)
                return res.status(401).json({ message: "Invalid credentials" });

            res.json(results[0]);
        }
    );
});

export default router;