import express from "express";
import { selectSimple, selectJoin } from "../controllers/selectController.js";

const router = express.Router();

// /api/select/simple/:id?table=users
router.get("/simple/:id", selectSimple);

// /api/select/join/:title?limit=1000
router.get("/join/:title", selectJoin);

export default router;
