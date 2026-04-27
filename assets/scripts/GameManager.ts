import { _decorator, Component, Label } from 'cc';
import { PlayerController } from './PlayerController';

const { ccclass, property } = _decorator;

@ccclass('GameManager')
export class GameManager extends Component {
    public static instance: GameManager | null = null;

    @property(Label)
    resultLabel: Label | null = null;

    @property(PlayerController)
    player: PlayerController | null = null;

    private isWin: boolean = false;

    onLoad() {
        GameManager.instance = this;

        if (this.resultLabel) {
            this.resultLabel.string = '';
            this.resultLabel.node.active = false;
        }
    }

    onDestroy() {
        if (GameManager.instance === this) {
            GameManager.instance = null;
        }
    }

    public winGame() {
        if (this.isWin) {
            return;
        }

        this.isWin = true;

        if (this.player) {
            this.player.stopControl();
        }

        if (this.resultLabel) {
            this.resultLabel.node.active = true;
            this.resultLabel.string = '通关成功';
        }

        console.log('通关成功');
    }
}
