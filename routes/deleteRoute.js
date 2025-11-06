// routes/deleteRoute.js
import express from "express";
import { deleteSingle, deleteBulk } from "../controllers/deleteController.js";

const router = express.Router();

// DELETE /api/delete/single/:id?table=users
router.delete("/single/:id", deleteSingle);

// DELETE /api/delete/bulk
router.delete("/bulk", deleteBulk);

export default router;
