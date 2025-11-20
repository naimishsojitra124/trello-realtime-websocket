import { Request, Response } from "express";
import { TrelloService } from "../services/trelloService";

export const createList = async (req: Request, res: Response) => {
  try {
    const { boardId, name } = req.body;

    if (!boardId || !name) {
      return res.status(400).json({ error: "boardId and name are required" });
    }

    const newList = await TrelloService.createList(boardId, name);
    res.json(newList);
  } catch (err: any) {
    console.error("Error creating list:", err.message);
    res.status(500).json({ error: err.message });
  }
};

export const renameList = async (req: Request, res: Response) => {
  try {
    const { listId } = req.params;
    const { name } = req.body;

    const updated = await TrelloService.updateList(listId, name);
    res.json(updated);
  } catch (err: any) {
    console.error("Error renaming list:", err.message);
    res.status(500).json({ error: err.message });
  }
};

export const deleteList = async (req: Request, res: Response) => {
  try {
    const { listId } = req.params;

    const deleted = await TrelloService.deleteList(listId);
    res.json({ success: true, deleted });
  } catch (err: any) {
    console.error("Error deleting list:", err.message);
    res.status(500).json({ error: err.message });
  }
};
