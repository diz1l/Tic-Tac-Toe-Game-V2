import { GameScene } from "@features";
import cls from './GamePage.module.scss';

export function GamePage() {
    return (
        <div className={cls.page}>
            <GameScene />
        </div>
    );
}

