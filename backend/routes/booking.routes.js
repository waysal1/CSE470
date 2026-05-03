import express from "express";
import db from "../config/db.js";

const router = express.Router();

router.post("/", (req, res) => {
    const { user_id, event_id, total_amount } = req.body;

    db.query(
        "INSERT INTO bookings (user_id, event_id, total_amount) VALUES (?, ?, ?)",
        [user_id, event_id, total_amount],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Booking successful" });
        }
    );
});

export default router;