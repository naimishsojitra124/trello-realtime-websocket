import { Request, Response } from "express";
import { TrelloService } from "../services/trelloService";

export const createBoard = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Board name is required" });
    }

    const board = await TrelloService.createBoard(name);
    res.json(board);
  } catch (err: any) {
    console.error("Error creating board:", err.message);
    res.status(500).json({ error: err.message });
  }
};

export const getBoardDetails = async (req: Request, res: Response) => {
  try {
    const { boardId } = req.params;
    const board = await TrelloService.getBoard(boardId);
    res.json(board);
  } catch (err: any) {
    console.error("Error fetching board:", err.message);
    res.status(500).json({ error: err.message });
  }
};

export const getAllBoards = async (req: Request, res: Response) => {
  try {
    const boards = await TrelloService.getAllBoards();
    res.json(boards);
  } catch (err: any) {
    console.error("Error fetching all boards:", err.message);
    res.status(500).json({ error: err.message });
  }
};

export const getBoardLists = async (req: Request, res: Response) => {
  try {
    const { boardId } = req.params;
    const lists = await TrelloService.getBoardLists(boardId);
    res.json(lists);
  } catch (err: any) {
    console.error("Error fetching board lists:", err.message);
    res.status(500).json({ error: err.message });
  }
};
