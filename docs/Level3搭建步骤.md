# 火头仔离谱大冒险 Level3 场景搭建步骤

## 关卡信息

```txt
第3关：火头仔的火，也能用
定位：道具反应关
目标：打开被木箱挡住的门
道具：火种
提示：别怕火，火头仔就该会用火。
```

## 推荐节点结构

```txt
Level3
├── Player
├── Ground
├── FireSeed
├── BurnBox
├── Door
├── GameManager
└── InputController
```

## 火种 FireSeed

1. 创建节点 `FireSeed`，放在玩家和木箱之间。
2. 添加 `Sprite`，可先用火焰图片或简单火焰图。
3. 添加 `RigidBody2D`：

```txt
Type = Static
```

4. 添加 `BoxCollider2D`：

```txt
Sensor = true
Tag = 30
```

5. 挂载脚本：

```txt
FireSeed.ts
```

6. 设置：

```txt
Player Tag = 10
```

玩家碰到火种后，火种隐藏，玩家进入“带火”状态。

## 木箱 BurnBox

1. 创建节点 `BurnBox`，放在门前挡住路。
2. 添加 `Sprite`、`RigidBody2D`、`BoxCollider2D`。
3. `RigidBody2D`：

```txt
Type = Static
```

4. `BoxCollider2D`：

```txt
Tag = 1
```

5. 挂载脚本：

```txt
BurnBox.ts
```

6. 设置：

```txt
Player Tag = 10
Burn Duration = 0.35
```

玩家如果没有火种，木箱就是普通障碍。玩家带火碰到木箱后，木箱 Collider 关闭并播放缩小消失动画。

## 门 Door

右侧门继续使用 `Door.ts`，门的 Sensor Collider 放在木箱后面。

```txt
玩家拾取火种
碰到木箱
木箱烧掉
进入门
通关成功
```
