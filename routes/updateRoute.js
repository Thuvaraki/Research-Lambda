import express from "express";
import { updateSingle, updateBulk } from "../controllers/updateController.js";

const router = express.Router();

// PUT /api/update/single/:id?table=users
router.put("/single/:id", updateSingle);

// PUT /api/update/bulk
router.put("/bulk", updateBulk);

export default router;
