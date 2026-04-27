import { _decorator, Component, Node } from 'cc';
import { PlayerController } from './PlayerController';

const { ccclass, property } = _decorator;

@ccclass('InputController')
export class InputController extends Component {
    @property(PlayerController)
    player: PlayerController | null = null;

    @property(Node)
    leftButton: Node | null = null;

    @property(Node)
    rightButton: Node | null = null;

    @property(Node)
    jumpButton: Node | null = null;

    onLoad() {
        this.bindButtons();
    }

    onDestroy() {
        this.unbindButtons();
    }

    private bindButtons() {
        if (this.leftButton) {
            this.leftButton.on(Node.EventType.TOUCH_START, this.onLeftDown, this);
            this.leftButton.on(Node.EventType.TOUCH_END, this.onLeftUp, this);
            this.leftButton.on(Node.EventType.TOUCH_CANCEL, this.onLeftUp, this);
        }

        if (this.rightButton) {
            this.rightButton.on(Node.EventType.TOUCH_START, this.onRightDown, this);
            this.rightButton.on(Node.EventType.TOUCH_END, this.onRightUp, this);
            this.rightButton.on(Node.EventType.TOUCH_CANCEL, this.onRightUp, this);
        }

        if (this.jumpButton) {
            this.jumpButton.on(Node.EventType.TOUCH_START, this.onJump, this);
        }
    }

    private unbindButtons() {
        if (this.leftButton) {
            this.leftButton.off(Node.EventType.TOUCH_START, this.onLeftDown, this);
            this.leftButton.off(Node.EventType.TOUCH_END, this.onLeftUp, this);
            this.leftButton.off(Node.EventType.TOUCH_CANCEL, this.onLeftUp, this);
        }

        if (this.rightButton) {
            this.rightButton.off(Node.EventType.TOUCH_START, this.onRightDown, this);
            this.rightButton.off(Node.EventType.TOUCH_END, this.onRightUp, this);
            this.rightButton.off(Node.EventType.TOUCH_CANCEL, this.onRightUp, this);
        }

        if (this.jumpButton) {
            this.jumpButton.off(Node.EventType.TOUCH_START, this.onJump, this);
        }
    }

    private onLeftDown() {
        this.player?.moveLeftDown();
    }

    private onLeftUp() {
        this.player?.moveLeftUp();
    }

    private onRightDown() {
        this.player?.moveRightDown();
    }

    private onRightUp() {
        this.player?.moveRightUp();
    }

    private onJump() {
        this.player?.jump();
    }
}
