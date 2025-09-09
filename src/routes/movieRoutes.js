import express from "express";
import * as movieController from "../controllers/movieController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

// Rotas públicas
router.get("/", movieController.getAll);
router.get("/:id", movieController.getById);

// Rotas protegidas
router.use(authMiddleware);
router.post("/", movieController.create);
router.put("/:id", movieController.update);
router.delete("/:id", movieController.remove);

export default router;
