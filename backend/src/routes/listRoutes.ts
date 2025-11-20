import { Router } from "express";
import {
  createList,
  deleteList,
  renameList,
} from "../controllers/listController";

const router = Router();

router.post("/lists", createList);
router.put("/lists/:listId", renameList);
router.delete("/lists/:listId", deleteList);

export default router;
