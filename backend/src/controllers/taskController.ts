import { Request, Response } from "express";
import { TrelloService } from "../services/trelloService";

export const createTask = async (req: Request, res: Response) => {
  try {
    const { listId, name, desc } = req.body;
    const card = await TrelloService.createCard(listId, name, desc);
    res.json(card);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const getListCards = async (req: Request, res: Response) => {
  try {
    const listId = req.params.listId;
    const cards = await TrelloService.getListCards(listId);
    res.json(cards);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const updateTask = async (req: Request, res: Response) => {
  try {
    const cardId = req.params.cardId;
    const updated = await TrelloService.updateCard(cardId, req.body);
    res.json(updated);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
export const deleteTask = async (req: Request, res: Response) => {
  try {
    const { cardId } = req.params;
    const deleted = await TrelloService.deleteCard(cardId);
    res.json({ success: true, deleted });
  } catch (err: any) {
    console.error("Error deleting task:", err.message);
    res.status(500).json({ error: err.message });
  }
};
