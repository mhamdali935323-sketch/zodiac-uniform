import { Router } from "express";
import { uniformCategories } from "../constants/catalog.js";

const router = Router();

router.get("/uniform-categories", (req, res) => {
  res.json({
    data: uniformCategories,
  });
});

export default router;
