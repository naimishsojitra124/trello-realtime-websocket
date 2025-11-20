import { useEffect, useState } from "react";
import { TrelloAPI } from "../api/trelloApi";
import { AiOutlinePlus, AiOutlineDown } from "react-icons/ai";

const Navbar = ({
  boardId,
  onBoardSelected,
}: {
  boardId: string;
  onBoardSelected: (id: string) => void;
}) => {
  const [boards, setBoards] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [newBoardName, setNewBoardName] = useState("");

  // Fetch all boards
  const loadBoards = async () => {
    const res = await TrelloAPI.getAllBoards();
    setBoards(res.data);
  };

  useEffect(() => {
    loadBoards();
  }, []);

  const createBoard = async () => {
    if (!newBoardName.trim()) return;

    const res = await TrelloAPI.createBoard(newBoardName);
    const newId = res.data.id;

    setShowModal(false);
    setNewBoardName("");
    loadBoards(); // refresh list
    onBoardSelected(newId);
  };

  return (
    <div className="w-full bg-black/30 backdrop-blur-md h-14 flex items-center px-6 border-b border-white/10 text-white relative z-100">
      {/* Current Board Title */}
      <div className="relative">
        <button
          className="flex items-center gap-2 text-lg font-semibold"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          Board: {boards.find((b) => b.id === boardId)?.name ?? "Loading..."}
          <AiOutlineDown />
        </button>

        {/* Dropdown */}
        {showDropdown && (
          <div className="absolute left-0 mt-2 bg-[#1a1a1a] border border-gray-700 rounded-lg shadow-lg w-64 z-200 max-h-64 overflow-y-auto">
            {boards.map((board) => (
              <div
                key={board.id}
                onClick={() => {
                  onBoardSelected(board.id);
                  setShowDropdown(false);
                }}
                className="px-4 py-2 cursor-pointer hover:bg-[#2a2a2a]"
              >
                {board.name}
              </div>
            ))}

            <div className="border-t border-gray-700">
              <button
                onClick={() => {
                  setShowDropdown(false);
                  setShowModal(true);
                }}
                className="flex items-center gap-2 px-4 py-2 text-blue-400 hover:bg-[#2a2a2a] w-full"
              >
                <AiOutlinePlus /> Create New Board
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Create Board Modal */}
      {showModal && (
        <div className="absolute inset-0 pt-28 flex items-center justify-center z-300">
          <div className="bg-[#1c1f1f] p-6 rounded-xl border border-gray-700 w-96 shadow-xl">
            <h2 className="text-xl font-semibold mb-4">Create a new board</h2>

            <input
              value={newBoardName}
              onChange={(e) => setNewBoardName(e.target.value)}
              placeholder="Board title"
              className="w-full p-2 rounded bg-[#2a2d2d] text-white border border-gray-700"
              autoFocus
            />

            <div className="flex justify-end mt-4 gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={createBoard}
                className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
