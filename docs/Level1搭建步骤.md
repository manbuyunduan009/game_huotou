# 火头离谱大冒险 Level1 场景搭建步骤

## 目标效果

主角从左侧出生，通过屏幕按钮左右移动和跳跃，跳过中间小方块障碍，碰到右侧门后先播放开门动作，火头自动走进门并缩小消失，然后显示“通关成功”。

## 一、创建场景

1. 在 Cocos Creator 3.x 中打开项目。
2. 在 `assets` 下创建场景：`Level1.scene`。
3. 打开 `Level1.scene`。
4. 确认场景中有 `Canvas` 和 `Camera`。

## 二、开启 2D 物理

1. 打开 `项目 -> 项目设置 -> 功能裁剪`。
2. 确认启用 `2D Physics`。
3. 打开 `项目 -> 项目设置 -> 物理 -> 2D`。
4. 设置重力：

```txt
Gravity X = 0
Gravity Y = -960
```

## 三、推荐节点结构

```txt
Level1
├── Player
├── Ground
├── Obstacle
├── Door
├── GameManager
└── InputController

Canvas
├── LeftButton
├── RightButton
├── JumpButton
└── ResultLabel
```

## 四、创建地面 Ground

1. 在 `Level1` 下创建节点 `Ground`。
2. 添加组件：`UITransform`、`Sprite`、`RigidBody2D`、`BoxCollider2D`。
3. 节点位置：

```txt
Position X = 0
Position Y = -250
```

4. `UITransform`：

```txt
Width = 900
Height = 60
```

5. `RigidBody2D`：

```txt
Type = Static
```

6. `BoxCollider2D`：

```txt
Size Width = 900
Size Height = 60
Tag = 1
```

`Tag = 1` 代表地面类物体，玩家碰到它可以跳跃。

## 五、创建玩家 Player

1. 在 `Level1` 下创建节点 `Player`。
2. 添加组件：`UITransform`、`Sprite`、`RigidBody2D`、`BoxCollider2D`、`PlayerController.ts`。
3. 节点位置：

```txt
Position X = -350
Position Y = -120
```

4. `UITransform`：

```txt
Width = 50
Height = 80
```

5. `RigidBody2D`：

```txt
Type = Dynamic
Fixed Rotation = true
Gravity Scale = 1
```

6. `BoxCollider2D`：

```txt
Size Width = 50
Size Height = 80
Tag = 10
```

`Tag = 10` 代表玩家。

7. `PlayerController.ts`：

```txt
Move Speed = 220
Jump Speed = 520
Ground Tag = 1
```

## 六、创建中间障碍 Obstacle

1. 在 `Level1` 下创建节点 `Obstacle`。
2. 添加组件：`UITransform`、`Sprite`、`RigidBody2D`、`BoxCollider2D`。
3. 节点位置：

```txt
Position X = 0
Position Y = -190
```

4. `UITransform`：

```txt
Width = 70
Height = 70
```

5. `RigidBody2D`：

```txt
Type = Static
```

6. `BoxCollider2D`：

```txt
Size Width = 70
Size Height = 70
Tag = 1
```

障碍物也设置 `Tag = 1`，这样玩家站到障碍物上时也能跳跃。

## 七、创建门 Door

1. 在 `Level1` 下创建节点 `Door`。
2. 给 `Door` 添加组件：`UITransform`、`RigidBody2D`、`BoxCollider2D`、`Door.ts`。
3. 节点位置：

```txt
Position X = 360
Position Y = -150
```

4. `Door` 的 `UITransform`：

```txt
Width = 80
Height = 140
```

5. `RigidBody2D`：

```txt
Type = Static
```

6. `BoxCollider2D`：

```txt
Size Width = 80
Size Height = 140
Sensor = true
```

7. 在 `Door` 下创建子节点 `DoorView`。
8. 给 `DoorView` 添加 `UITransform` 和 `Sprite`。
9. `DoorView` 的位置：

```txt
Position X = 0
Position Y = 0
```

10. `DoorView` 的 `UITransform`：

```txt
Width = 80
Height = 140
```

11. `Door.ts`：

```txt
Player Tag = 10
Door View = Door/DoorView
Open Duration = 0.35
Enter Duration = 0.45
```

`Sensor = true` 表示门只检测碰撞，不阻挡玩家。
`DoorView` 只负责显示，碰到门时会被缩放成打开的样子。
开门完成后，`Door.ts` 会调用 `PlayerController.enterDoor()`，让火头移动到门的位置并缩小隐藏，最后再显示通关文字。

## 八、创建通关文字 ResultLabel

1. 在 `Canvas` 下创建 `Label`。
2. 命名为 `ResultLabel`。
3. 节点位置：

```txt
Position X = 0
Position Y = 120
```

4. `Label` 文本：

```txt
通关成功
```

5. 推荐样式：

```txt
Font Size = 60
Color = 白色或黄色
```

6. 默认隐藏：

```txt
Active = false
```

## 九、创建 GameManager

1. 在 `Level1` 下创建空节点 `GameManager`。
2. 挂载 `GameManager.ts`。
3. 在属性面板绑定：

```txt
Result Label = Canvas/ResultLabel
Player = Level1/Player
```

## 十、创建屏幕按钮

在 `Canvas` 下创建 3 个按钮节点。

### LeftButton

```txt
Name = LeftButton
Position X = -300
Position Y = -220
Text = 左
```

### RightButton

```txt
Name = RightButton
Position X = -180
Position Y = -220
Text = 右
```

### JumpButton

```txt
Name = JumpButton
Position X = 300
Position Y = -220
Text = 跳
```

## 十一、创建 InputController

1. 在 `Level1` 下创建空节点 `InputController`。
2. 挂载 `InputController.ts`。
3. 在属性面板绑定：

```txt
Player = Level1/Player
Left Button = Canvas/LeftButton
Right Button = Canvas/RightButton
Jump Button = Canvas/JumpButton
```

## 十二、摄像机建议

选中 `Camera`：

```txt
Projection = Orthographic
Ortho Height = 640
Position X = 0
Position Y = 0
Position Z = 1000
```

## 十三、运行前检查

```txt
Player: RigidBody2D Dynamic, BoxCollider2D Tag = 10
Ground: RigidBody2D Static, BoxCollider2D Tag = 1
Obstacle: RigidBody2D Static, BoxCollider2D Tag = 1
Door: RigidBody2D Static, BoxCollider2D Sensor = true
GameManager: 已绑定 ResultLabel 和 Player
InputController: 已绑定 Player、LeftButton、RightButton、JumpButton
2D Gravity Y = -960
```
