import React from "react"
import type { Cell } from "../helpers/types";
import { createCells } from "../helpers/functions"

export default function MapGrid(colsnrows: { cols: number, rows: number }) {
   const [cells, setCells] = React.useState<Cell[]>(() =>
      createCells(colsnrows.rows, colsnrows.cols)
   );
   const changeCellState = (cellId: number) => {
      setCells(prevCells =>
         prevCells.map(cell =>
            cell.cellId === cellId ? { ...cell, active: !cell.active } : cell
         )
      );
   }
   React.useEffect(() => {
      setCells(createCells(colsnrows.rows, colsnrows.cols));
   }, [colsnrows.rows, colsnrows.cols]);
   return (
      <div className={`grid grid-cols-${colsnrows.cols} w-100`}>
         {cells.map(cell => (
            <div onClick={() => changeCellState(cell.cellId)} className={cell.active ? `border-2 border-green-600 w-10 h-10 selection:bg-transparent cursor-pointer` : `border-2  border-black w-10 h-10 opacity-5 selection:bg-transparent cursor-pointer`} key={cell.cellId}>{cell.cellId}</div>
         ))}
      </div>
   )
}
