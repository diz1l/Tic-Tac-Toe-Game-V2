import { useGameStore } from "../../entities";
import type { History } from "../types";

export function useGameActions() {
    const setSquares = useGameStore((state) => state.setSquares);
    const setXIsNext = useGameStore((state) => state.setXIsNext);

    function jumpTo(historyIndex: number, history: History) {
        if (historyIndex === 0) {
            setSquares(Array(9).fill(null));
            setXIsNext(true);
            return;
        }
        const nextSquares = history[historyIndex - 1];
        setSquares(nextSquares);
        setXIsNext(historyIndex % 2 === 0);
    }

    return { jumpTo };
}

