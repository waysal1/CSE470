import db from "../config/db.js";

// Approve event
export const approveEvent = (req, res) => {
    const eventId = req.params.id;

    db.query(
        "UPDATE events SET status='approved' WHERE id=?",
        [eventId],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Event approved" });
        }
    );
};

// Reject event
export const rejectEvent = (req, res) => {
    const eventId = req.params.id;

    db.query(
        "UPDATE events SET status='rejected' WHERE id=?",
        [eventId],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Event rejected" });
        }
    );
};