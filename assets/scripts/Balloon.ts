import {
    _decorator,
    Component,
    Collider2D,
    Contact2DType,
    IPhysics2DContact,
} from 'cc';
import { PlayerController } from './PlayerController';

const { ccclass, property } = _decorator;

@ccclass('Balloon')
export class Balloon extends Component {
    @property
    playerTag: number = 10;

    @property
    floatDuration: number = 4.2;

    private col: Collider2D | null = null;
    private picked: boolean = false;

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
        if (this.picked || otherCollider.tag !== this.playerTag) {
            return;
        }

        const player = otherCollider.getComponent(PlayerController);
        if (!player) {
            return;
        }

        this.picked = true;
        player.activateFloat(this.floatDuration);
        this.node.active = false;
    }
}
