# 火头离谱大冒险 Level2 场景搭建步骤

## 关卡信息

```txt
第2关：飞一下试试
定位：第一个道具关
目标：跨过较宽的坑
道具：气球
提示：有些东西，看起来轻，真的能飞。
```

## 核心结构

```txt
Level2
├── Player
├── GroundLeft
├── GroundRight
├── Balloon
├── Door
├── GameManager
└── InputController
```

## 地面和坑

创建两个静态地面，中间留空作为坑。

```txt
GroundLeft  Position X = -230, Y = -250, Width = 430, Height = 60
GroundRight Position X = 280,  Y = -250, Width = 360, Height = 60
```

两个地面都添加：

```txt
RigidBody2D Type = Static
BoxCollider2D Tag = 1
```

## 气球 Balloon

1. 在坑前创建节点 `Balloon`。
2. 添加 `Sprite`，可先用简单圆形图或后续替换正式气球图。
3. 添加 `RigidBody2D`：

```txt
Type = Static
```

4. 添加 `BoxCollider2D`：

```txt
Sensor = true
Tag = 20
```

5. 挂载脚本：

```txt
Balloon.ts
```

6. 设置参数：

```txt
Player Tag = 10
Float Duration = 4.2
```

玩家碰到气球后，气球隐藏，玩家会短暂降低重力并限制下落速度。

## PlayerController 新增参数

玩家的 `PlayerController.ts` 新增：

```txt
Float Duration = 4.2
Float Gravity Scale = 0.18
Max Float Fall Speed = 90
```

建议保持：

```txt
RigidBody2D Type = Dynamic
Gravity Scale = 1
Fixed Rotation = true
BoxCollider2D Tag = 10
```

## 门 Door

右侧门继续使用第1关的 `Door.ts`。

```txt
Door Position X = 360, Y = -150
BoxCollider2D Sensor = true
Door View = Door/DoorView
Open Duration = 0.35
Enter Duration = 0.45
```

## 通关流程

```txt
玩家拾取气球
短暂漂浮
飘过宽坑
进入右侧门
显示通关成功
```
