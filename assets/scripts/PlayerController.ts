import {
    _decorator,
    Component,
    RigidBody2D,
    Collider2D,
    Contact2DType,
    IPhysics2DContact,
    Vec3,
    tween,
    v2,
} from 'cc';

const { ccclass, property } = _decorator;

@ccclass('PlayerController')
export class PlayerController extends Component {
    @property
    moveSpeed: number = 220;

    @property
    jumpSpeed: number = 520;

    @property
    groundTag: number = 1;

    @property
    floatDuration: number = 4.2;

    @property
    floatGravityScale: number = 0.18;

    @property
    maxFloatFallSpeed: number = 90;

    private rb: RigidBody2D | null = null;
    private col: Collider2D | null = null;
    private moveDir: number = 0;
    private groundContactCount: number = 0;
    private locked: boolean = false;
    private floatTimer: number = 0;
    private normalGravityScale: number = 1;
    private hasFireSeed: boolean = false;

    onLoad() {
        this.rb = this.getComponent(RigidBody2D);
        this.col = this.getComponent(Collider2D);

        if (this.rb) {
            this.normalGravityScale = this.rb.gravityScale;
        }

        if (this.col) {
            this.col.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
            this.col.on(Contact2DType.END_CONTACT, this.onEndContact, this);
        }
    }

    onDestroy() {
        if (this.col) {
            this.col.off(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
            this.col.off(Contact2DType.END_CONTACT, this.onEndContact, this);
        }
    }

    update(deltaTime: number) {
        if (!this.rb || this.locked) {
            return;
        }

        this.updateFloat(deltaTime);

        // Buttons control x velocity. Gravity, jump, and balloon float control y velocity.
        const velocity = this.rb.linearVelocity;
        this.rb.linearVelocity = v2(this.moveDir * this.moveSpeed, velocity.y);
    }

    public moveLeftDown() {
        if (this.locked) return;
        this.moveDir = -1;
    }

    public moveLeftUp() {
        if (this.moveDir === -1) {
            this.moveDir = 0;
        }
    }

    public moveRightDown() {
        if (this.locked) return;
        this.moveDir = 1;
    }

    public moveRightUp() {
        if (this.moveDir === 1) {
            this.moveDir = 0;
        }
    }

    public jump() {
        if (!this.rb || this.locked) {
            return;
        }

        const velocity = this.rb.linearVelocity;

        if (this.isOnGround()) {
            this.rb.linearVelocity = v2(velocity.x, this.jumpSpeed);
            return;
        }

        // While carrying the balloon, jump gives a small lift instead of a full jump.
        if (this.isFloating()) {
            this.rb.linearVelocity = v2(velocity.x, this.jumpSpeed * 0.35);
        }
    }

    public stopControl() {
        this.locked = true;
        this.moveDir = 0;
        this.stopFloat();

        if (this.rb) {
            this.rb.linearVelocity = v2(0, 0);
        }
    }

    public activateFloat(duration: number = this.floatDuration) {
        if (!this.rb || this.locked) {
            return;
        }

        this.floatTimer = duration;
        this.rb.gravityScale = this.floatGravityScale;

        const velocity = this.rb.linearVelocity;
        this.rb.linearVelocity = v2(velocity.x, Math.max(velocity.y, this.jumpSpeed * 0.18));
    }

    public collectFireSeed() {
        this.hasFireSeed = true;
    }

    public hasFire(): boolean {
        return this.hasFireSeed;
    }

    public consumeFireSeed() {
        this.hasFireSeed = false;
    }

    public enterDoor(targetPosition: Vec3, duration: number, onComplete?: () => void) {
        this.stopControl();

        // Disable physics while the player walks into the opened door.
        if (this.rb) {
            this.rb.enabled = false;
        }

        if (this.col) {
            this.col.enabled = false;
        }

        const scale = this.node.scale;
        const smallScale = new Vec3(scale.x * 0.35, scale.y * 0.35, scale.z);

        tween(this.node)
            .to(duration, {
                position: targetPosition,
                scale: smallScale,
            }, { easing: 'sineInOut' })
            .call(() => {
                this.node.active = false;

                if (onComplete) {
                    onComplete();
                }
            })
            .start();
    }

    private isOnGround(): boolean {
        return this.groundContactCount > 0;
    }

    private isFloating(): boolean {
        return this.floatTimer > 0;
    }

    private updateFloat(deltaTime: number) {
        if (!this.rb || !this.isFloating()) {
            return;
        }

        this.floatTimer -= deltaTime;

        if (this.floatTimer <= 0) {
            this.stopFloat();
            return;
        }

        const velocity = this.rb.linearVelocity;
        if (velocity.y < -this.maxFloatFallSpeed) {
            this.rb.linearVelocity = v2(velocity.x, -this.maxFloatFallSpeed);
        }
    }

    private stopFloat() {
        this.floatTimer = 0;

        if (this.rb) {
            this.rb.gravityScale = this.normalGravityScale;
        }
    }

    private onBeginContact(
        selfCollider: Collider2D,
        otherCollider: Collider2D,
        contact: IPhysics2DContact | null
    ) {
        // Ground and obstacle colliders use tag 1.
        if (otherCollider.tag === this.groundTag) {
            this.groundContactCount++;
        }
    }

    private onEndContact(
        selfCollider: Collider2D,
        otherCollider: Collider2D,
        contact: IPhysics2DContact | null
    ) {
        if (otherCollider.tag !== this.groundTag) {
            return;
        }

        this.groundContactCount--;

        if (this.groundContactCount < 0) {
            this.groundContactCount = 0;
        }
    }
}
