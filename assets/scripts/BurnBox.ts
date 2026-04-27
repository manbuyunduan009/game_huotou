import {
    _decorator,
    Component,
    Collider2D,
    Contact2DType,
    IPhysics2DContact,
    tween,
    Vec3,
} from 'cc';
import { PlayerController } from './PlayerController';

const { ccclass, property } = _decorator;

@ccclass('BurnBox')
export class BurnBox extends Component {
    @property
    playerTag: number = 10;

    @property
    burnDuration: number = 0.8;

    private col: Collider2D | null = null;
    private burned: boolean = false;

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
        if (this.burned || otherCollider.tag !== this.playerTag) {
            return;
        }

        const player = otherCollider.getComponent(PlayerController);
        if (!player || !player.hasFire()) {
            return;
        }

        this.burned = true;
        player.consumeFireSeed();

        if (this.col) {
            this.col.enabled = false;
        }

        tween(this.node)
            .to(this.burnDuration, {
                scale: new Vec3(0.1, 0.1, 1),
            }, { easing: 'sineIn' })
            .call(() => {
                this.node.active = false;
            })
            .start();
    }
}
