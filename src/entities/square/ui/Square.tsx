import cls from './Square.module.scss'

interface SquareProps {
    value: string | null
    onSquareClick: () => void
}

export function Square({ value, onSquareClick }: SquareProps) {
    return (
        <button
            className={cls.squares}
            onClick={onSquareClick}
        >
            {value}
        </button>
    )
}

