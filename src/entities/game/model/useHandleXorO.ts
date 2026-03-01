import { useGameStore } from "./store.ts";
import { calculateWinner, calculateTurns } from "@shared/lib/calculateWinner.ts";

export const useHandleXorO = () => {
    const squares = useGameStore((state) => state.squares);
    const setSquares = useGameStore((state) => state.setSquares);
    const xIsNext = useGameStore((state) => state.xIsNext);
    const setXIsNext = useGameStore((state) => state.setXIsNext);
    const history = useGameStore((state) => state.history);
    const setHistory = useGameStore((state) => state.setHistory);

    const player = xIsNext ? 'X' : 'O';
    const winner = calculateWinner(squares);
    const turns = calculateTurns(squares);

    function handleClick(i: number) {
        if (squares[i] || winner) return;
        const nextSquares = squares.slice();
        nextSquares[i] = player;
        handlePlay(nextSquares);
    }

    function handlePlay(nextSquares: Array<string | null>) {
        const newHistory = [...history, nextSquares];
        setHistory(newHistory);
        setSquares(nextSquares);
        setXIsNext(!xIsNext);
    }

    return {
        squares,
        handleClick,
        player,
        winner,
        turns,
        history,
        handlePlay,
    };
};

