export type Cell = { cellId: number; active: boolean };

export type Booking = {
   jobs: string[];
   address: string;
   date: string;
   timeline: {start: string; end: string};
   email: string;
   toolsProvided: boolean;
}
export type Login = {
   firstName: string;
   secondName: string;
   email: string;
   address: string;
   file: File | null;
}
