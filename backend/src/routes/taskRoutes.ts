import { Router } from "express";
import { createTask, updateTask, deleteTask, getListCards } from "../controllers/taskController";

const router = Router();

router.post("/tasks", createTask);
router.get("/lists/:listId/cards", getListCards);
router.put("/tasks/:cardId", updateTask);
router.delete("/tasks/:cardId", deleteTask);

export default router;
