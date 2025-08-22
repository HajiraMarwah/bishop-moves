import React, { useState } from "react";
import "./chessboard.css";

const BishopBoard = () => {
  const [activeCell, setActiveCell] = useState(null);

  const getBishopMoves = (row, col) => {
    const moves = [];
    const directions = [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ];

    directions.forEach(([dr, dc]) => {
      let r = row + dr;
      let c = col + dc;
      while (r >= 0 && r < 8 && c >= 0 && c < 8) {
        moves.push(`${r}-${c}`);
        r += dr;
        c += dc;
      }
    });

    return moves;
  };

  const handleEnter = (row, col) => {
    setActiveCell({ row, col });
  };

  const handleLeave = () => {
    setActiveCell(null);
  };

  return (
    <div
      className="chessboard"
      role="grid"
      onMouseLeave={handleLeave}
    >
      {Array.from({ length: 8 }).map((_, row) =>
        Array.from({ length: 8 }).map((_, col) => {
          const cellId = `${row}-${col}`;
          const isHovered =
            activeCell && activeCell.row === row && activeCell.col === col;
          const isBishopMove =
            activeCell &&
            getBishopMoves(activeCell.row, activeCell.col).includes(cellId);

          return (
            <div
              key={cellId}
              role="gridcell"
              className={`
                cell
                ${(row + col) % 2 === 0 ? "white" : "black"}
                ${isHovered ? "hovered" : ""}
                ${isBishopMove ? "bishop-move" : ""}
              `}
              onMouseEnter={() => handleEnter(row, col)}
              onClick={() => handleEnter(row, col)}
            />
          );
        })
      )}
    </div>
  );
};

export default BishopBoard;
