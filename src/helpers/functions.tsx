import type { Cell } from "./types";

export function createCells(rows: number, cols: number): Cell[] {
   const cells: Cell[] = [];
   for (let i = 0; i < rows * cols; i++) {
      cells.push({ cellId: i, active: false });
   }
   return cells;
}
