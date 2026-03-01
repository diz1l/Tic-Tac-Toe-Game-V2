import { create } from "zustand";
import type {GameStore, HistoryUpdater, IsXtrueUpdater, SquaresUpdater} from "@shared";

export const useGameStore = create<GameStore>((set) => ({
    squares: Array(9).fill(null),
    setSquares: (nextSquares: SquaresUpdater | Array<string | null>) => {
        set((state: GameStore) => ({
            squares:
                typeof nextSquares === 'function'
                    ? nextSquares(state.squares)
                    : nextSquares,
        }));
    },
    xIsNext: true,
    setXIsNext: (nextXIsNext: IsXtrueUpdater | boolean) => {
        set((state: GameStore) => ({
            xIsNext:
                typeof nextXIsNext === 'function'
                    ? nextXIsNext(state.xIsNext)
                    : nextXIsNext,
        }))
    },
    history: [],
    setHistory: (nextHistory: HistoryUpdater | Array<Array<string | null>>) => {
        set((state: GameStore) => ({
            history:
                typeof nextHistory === 'function'
                    ? nextHistory(state.history)
                    : nextHistory,
        }))
    },
}));

