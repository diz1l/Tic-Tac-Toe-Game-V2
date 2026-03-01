import type { History } from "@shared";
import cls from './GameHistory.module.scss';

interface GameHistoryProps {
    history: History;
    onJumpTo: (index: number) => void;
}

export function GameHistory({ history, onJumpTo }: GameHistoryProps) {
    return (
        <div className={cls.history}>
            <ol className={cls.list}>
                {history.map((_: unknown, historyIndex: number) => {
                    const description =
                        historyIndex > 0
                            ? `Go to move #${historyIndex}`
                            : 'Go to game start'

                    return (
                        <li key={historyIndex} className={cls.item}>
                            <button
                                className={cls.button}
                                onClick={() => onJumpTo(historyIndex)}
                            >
                                {description}
                            </button>
                        </li>
                    )
                })}
            </ol>
        </div>
    );
}

