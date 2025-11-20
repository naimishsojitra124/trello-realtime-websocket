import { Router } from "express";
import {
  createBoard,
  getAllBoards,
  getBoardDetails,
  getBoardLists,
} from "../controllers/boardController";

const router = Router();

router.post("/boards", createBoard);
router.get("/boards/:boardId", getBoardDetails);
router.get("/boards", getAllBoards);
router.get("/boards/:boardId/lists", getBoardLists);

export default router;
