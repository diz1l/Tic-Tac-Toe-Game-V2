import { calculateTurns, calculateWinner, type Squares } from "@shared";
import cls from './GameStatus.module.scss';

interface GameStatusProps {
    squares: Squares;
    xIsNext: boolean;
}

export function GameStatus({ squares, xIsNext }: GameStatusProps) {
    const winner = calculateWinner(squares);
    const turns = calculateTurns(squares);
    const player = xIsNext ? 'X' : 'O';

    const status = !winner && !turns ? 'Draw' : winner ? `Winner: ${winner}` : `Next player: ${player}`;

    return <h4 className={cls.status}>{status}</h4>;
}

