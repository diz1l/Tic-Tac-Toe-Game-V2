import { Board, GameStatus, GameHistory } from "@widgets";
import { useGameStore, useHandleXorO } from "@entities";
import { useGameActions, type GameStore } from "@shared";
import cls from './GameScene.module.scss';

export function GameScene() {
    const { history } = useHandleXorO();
    const squares = useGameStore((state: GameStore) => state.squares);
    const xIsNext = useGameStore((state: GameStore) => state.xIsNext);
    const { jumpTo } = useGameActions();

    return (
        <div className={cls.container}>
            <h1 className={cls.titleName}>Tic Tac Toe</h1>
            <div className={cls.content}>
                <div className={cls.statusContainer}>
                    <h3 className={cls.title}>Game status</h3>
                    <div className={cls.status}>
                        <GameStatus squares={squares} xIsNext={xIsNext} />
                    </div>
                </div>
                <div className={cls.board}>
                    <Board />
                </div>
                <div className={cls.historyContainer}>
                    <h3 className={cls.title}>History</h3>
                    <div className={cls.history}>
                        <GameHistory history={history} onJumpTo={(index: number) => jumpTo(index, history)} />
                    </div>
                </div>
            </div>
        </div>
    );
}



