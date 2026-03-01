import { Square, useHandleXorO } from "@entities";
import cls from './Board.module.scss'

export default function Board() {
    const { squares, handleClick } = useHandleXorO();

    return (
        <div className={cls.board}>
            {squares.map((square: string | null, squareIndex: number) => (
                <Square
                    key={squareIndex}
                    value={square}
                    onSquareClick={() => handleClick(squareIndex)}
                />
            ))}
        </div>
    )
}

