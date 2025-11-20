import { useEffect, useState } from "react";
import { TrelloAPI } from "../api/trelloApi";
import { socket } from "../websocket/socket";
import List from "./List";
import type { List as ListType } from "../types/trelloTypes";
import AddListButton from "./AddListButton";
import SkeletonList from "./SkeletonList";
import { DragDropContext, Draggable, Droppable } from "@hello-pangea/dnd";

interface Props {
  boardId: string;
}

const Board = ({ boardId }: Props) => {
  const [lists, setLists] = useState<ListType[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBoardData = async () => {
    setLoading(true);
    const { data: listData } = await TrelloAPI.getBoardLists(boardId);

    const listsWithCards: ListType[] = await Promise.all(
      listData.map(async (list: any) => {
        const { data: cards } = await TrelloAPI.getListCards(list.id);
        return {
          id: list.id,
          name: list.name,
          cards,
        };
      })
    );

    setLists(listsWithCards);

    setLoading(false);
  };

  const createList = async (name: string) => {
    const tempId = "temp-" + Math.random();

    // optimistic UI
    setLists((prev) => [...prev, { id: tempId, name, cards: [] }]);

    try {
      await TrelloAPI.createList(boardId, name);
    } catch {
      fetchBoardData(); // rollback
    }
  };

  const handleDragEnd = async (result: any) => {
    const { source, destination, draggableId, type } = result;

    if (!destination) return;

    // List reorder
    if (type === "LIST") {
      const newLists = Array.from(lists);
      const [moved] = newLists.splice(source.index, 1);
      newLists.splice(destination.index, 0, moved);

      setLists(newLists);
      return;
    }

    // Card move
    if (type === "CARD") {
      if (
        source.droppableId === destination.droppableId &&
        source.index === destination.index
      ) {
        return; // nothing changed
      }

      const sourceList = lists.find((l) => l.id === source.droppableId);
      const destList = lists.find((l) => l.id === destination.droppableId);

      if (!sourceList || !destList) return;

      const draggedCard = sourceList.cards[source.index];

      // Optimistic UI
      const updatedLists = lists.map((list) => {
        if (list.id === sourceList.id) {
          const newCards = Array.from(list.cards);
          newCards.splice(source.index, 1); // remove
          return { ...list, cards: newCards };
        }
        if (list.id === destList.id) {
          const newCards = Array.from(list.cards);
          newCards.splice(destination.index, 0, draggedCard); // insert
          return { ...list, cards: newCards };
        }
        return list;
      });

      setLists(updatedLists);

      // API call to update Trello
      try {
        await TrelloAPI.updateTask(draggableId, {
          idList: destList.id,
        });
      } catch (err) {
        fetchBoardData(); // rollback
      }
    }
  };

  useEffect(() => {
    fetchBoardData();

    const handler = () => {
      fetchBoardData();
    };

    socket.on("trello-event", handler);

    return () => {
      socket.off("trello-event", handler);
    };
  }, [boardId]);

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="flex items-start gap-6 p-8 min-h-screen overflow-x-auto">
        {loading ? (
          <>
            <SkeletonList />
            <SkeletonList />
            <SkeletonList />
          </>
        ) : (
          <Droppable droppableId="board" direction="horizontal" type="LIST">
            {(provided) => (
              <div
                className="flex gap-6"
                ref={provided.innerRef}
                {...provided.droppableProps}
              >
                {lists.map((list, index) => (
                  <Draggable key={list.id} draggableId={list.id} index={index}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className="w-72"
                      >
                        <List
                          key={list.id}
                          list={list}
                          refresh={fetchBoardData}
                          dragHandleProps={provided.dragHandleProps}
                        />
                      </div>
                    )}
                  </Draggable>
                ))}
                <AddListButton onCreate={createList} />
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        )}
      </div>
    </DragDropContext>
  );
};

export default Board;
