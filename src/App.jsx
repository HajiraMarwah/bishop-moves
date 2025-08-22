import React from "react";
import BishopBoard from "./components/BishopBoard "; // adjust the path if needed
import "./components/chessboard.css"; // make sure the CSS is imported

function App() {
  return (
     <div className="app-container">
      <BishopBoard />
    </div>
  );
}

export default App;
