import express from "express";
import db from "../config/db.js";

const router = express.Router();

// Get all events
router.get("/", (req, res) => {
    db.query("SELECT * FROM events WHERE status='approved'", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// Create event (organizer)
router.post("/", (req, res) => {
    const { title, organizer_id } = req.body;

    db.query(
        "INSERT INTO events (title, organizer_id) VALUES (?, ?)",
        [title, organizer_id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Event created" });
        }
    );
});

export default router;