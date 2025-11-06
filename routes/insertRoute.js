import express from "express";
import { insertSingle, insertBulk } from "../controllers/insertController.js";

const router = express.Router();

// POST /api/insert/single
router.post("/single", insertSingle);

// POST /api/insert/bulk
router.post("/bulk", insertBulk);

export default router;
