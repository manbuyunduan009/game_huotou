import {
    _decorator,
    Component,
    Collider2D,
    Contact2DType,
    IPhysics2DContact,
    Node,
    Vec3,
    tween,
} from 'cc';
import { GameManager } from './GameManager';
import { PlayerController } from './PlayerController';

const { ccclass, property } = _decorator;

@ccclass('Door')
export class Door extends Component {
    @property
    playerTag: number = 10;

    @property(Node)
    doorView: Node | null = null;

    @property
    openDuration: number = 0.35;

    @property
    enterDuration: number = 0.45;

    private col: Collider2D | null = null;
    private triggered: boolean = false;
    private player: PlayerController | null = null;

    onLoad() {
        this.col = this.getComponent(Collider2D);

        if (this.col) {
            this.col.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
        }
    }

    onDestroy() {
        if (this.col) {
            this.col.off(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
        }
    }

    private onBeginContact(
        selfCollider: Collider2D,
        otherCollider: Collider2D,
        contact: IPhysics2DContact | null
    ) {
        if (this.triggered || otherCollider.tag !== this.playerTag) {
            return;
        }

        this.triggered = true;
        this.player = otherCollider.getComponent(PlayerController);
        this.playOpenDoor();
    }

    private playOpenDoor() {
        // doorView is only for visuals. If empty, the Door node opens itself.
        const target = this.doorView || this.node;
        const scale = target.scale;
        const openedScale = new Vec3(scale.x * 0.15, scale.y * 1.05, scale.z);

        tween(target)
            .to(this.openDuration, { scale: openedScale }, { easing: 'sineOut' })
            .call(() => {
                this.playPlayerEnterDoor();
            })
            .start();
    }

    private playPlayerEnterDoor() {
        if (!this.player) {
            this.finishLevel();
            return;
        }

        // Player and Door are expected to share the same parent in Level1.
        this.player.enterDoor(this.node.position.clone(), this.enterDuration, () => {
            this.finishLevel();
        });
    }

    private finishLevel() {
        if (GameManager.instance) {
            GameManager.instance.winGame();
        }
    }
}
