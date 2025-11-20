export interface Card {
  id: string;
  name: string;
  desc: string;
  idList: string;
}

export interface List {
  id: string;
  name: string;
  cards: Card[];
}
