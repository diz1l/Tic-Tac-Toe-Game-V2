export type Squares = Array<string | null>;

export type SquaresUpdater = (prevSquares: Squares) => Squares;

export type IsXtrueUpdater = (prevXIsNext: boolean) => boolean;

export type History = Array<Squares>;

export type HistoryUpdater = (prevHistory: History) => History;

export interface GameStore {
    squares: Squares;
    setSquares: (nextSquares: SquaresUpdater | Squares) => void;
    xIsNext: boolean;
    setXIsNext: (nextXIsNext: IsXtrueUpdater | boolean) => void;
    history: History;
    setHistory: (nextHistory: HistoryUpdater | History) => void;
}

