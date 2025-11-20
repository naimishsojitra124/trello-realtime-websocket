import dotenv from "dotenv";
dotenv.config();

export const TRELLO_KEY = process.env.TRELLO_KEY!;
export const TRELLO_TOKEN = process.env.TRELLO_TOKEN!;

export const BASE_URL = "https://api.trello.com/1";
