import express from "express";
import { approveEvent, rejectEvent } from "../controllers/admin.controller.js";

const router = express.Router();

router.put("/approve/:id", approveEvent);
router.put("/reject/:id", rejectEvent);

export default router;