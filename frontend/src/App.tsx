import { useState } from "react";
import Navbar from "./components/Navbar";
import Board from "./components/Board";

function App() {
  const [boardId, setBoardId] = useState(import.meta.env.VITE_DEFAULT_BOARD_ID);


  return (
    <div className="min-h-screen bg-linear-to-b from-[#002f4e] via-[#003f6b] to-[#004a84]">
      <Navbar boardId={boardId} onBoardSelected={setBoardId} />
      <Board boardId={boardId} />
    </div>
  );
}

export default App;
