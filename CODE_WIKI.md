# 吸血鬼幸存者 - Code Wiki

## 目录

1. [项目概述](#项目概述)
2. [技术栈](#技术栈)
3. [项目架构](#项目架构)
4. [目录结构](#目录结构)
5. [核心模块](#核心模块)
6. [游戏系统](#游戏系统)
7. [实体系统](#实体系统)
8. [武器系统](#武器系统)
9. [UI 系统](#ui-系统)
10. [配置系统](#配置系统)
11. [调试工具](#调试工具)
12. [测试体系](#测试体系)
13. [性能优化](#性能优化)
14. [开发指南](#开发指南)

---

## 项目概述

**项目名称**: Vampire Survivors Enhanced  
**版本**: 1.0.0  
**类型**: 浏览器生存动作游戏  
**灵感来源**: Vampire Survivors

### 核心特性

- **自动战斗**: 武器自动瞄准和攻击敌人
- **Roguelike 成长**: 通过经验升级，选择武器和被动道具
- **波次系统**: 随时间推进的敌人波次，难度递增
- **多种武器**: 11 种独特武器，支持进化系统
- **角色系统**: 多个可选角色，各有独特能力
- **成就系统**: 丰富的成就和挑战目标
- **排行榜**: 本地和在线排行榜
- **自适应音乐**: 根据游戏强度动态调整的背景音乐
- **哥特式音效**: 100% 程序化生成的音效系统

### 性能指标

- **目标帧率**: 60+ FPS（350+ 实体）
- **实际帧率**: 144 FPS（优化后）
- **内存占用**: ~834.5MB（优化后）
- **渲染效率**: 88.6%（分层渲染）

---

## 技术栈

### 前端技术

| 技术 | 版本 | 用途 |
|------|------|------|
| JavaScript | ES6+ | 主要编程语言 |
| HTML5 Canvas | - | 2D 渲染 |
| Web Audio API | - | 音频合成 |
| ES6 Modules | - | 模块化架构 |

### 开发工具

| 工具 | 版本 | 用途 |
|------|------|------|
| Jest | 30.3.0 | 单元测试框架 |
| ESLint | 10.0.3 | 代码检查 |
| Prettier | 3.8.1 | 代码格式化 |
| Husky | 9.1.7 | Git hooks |
| Puppeteer | 24.39.1 | 截图工具 |
| Express | 5.2.1 | 开发服务器 |

### 浏览器要求

- 支持 HTML5 Canvas
- 支持 ES6 Modules
- 支持 Web Audio API
- 现代浏览器（Chrome 90+, Firefox 88+, Safari 14+, Edge 90+）

---

## 项目架构

### 架构模式

项目采用 **实体-组件-系统（ECS）** 架构，结合传统的面向对象设计：

```
┌─────────────────────────────────────────────────────────┐
│                    游戏主循环 (Game Loop)                  │
├─────────────────────────────────────────────────────────┤
│  输入处理 → 系统更新 → 碰撞检测 → 渲染 → 下一帧          │
└─────────────────────────────────────────────────────────┘
                            ↓
        ┌───────────────────┼───────────────────┐
        ↓                   ↓                   ↓
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│   实体层       │  │   系统层       │  │   渲染层       │
│  (Entities)   │  │  (Systems)    │  │ (Rendering)   │
├───────────────┤  ├───────────────┤  ├───────────────┤
│ - Player      │  │ - Enemy       │  │ - Renderer    │
│ - Enemy       │  │ - Weapon      │  │ - Camera      │
│ - Projectile  │  │ - Collision   │  │ - Sprite      │
│ - Gem         │  │ - Experience  │  │ - Effects     │
│ - Component   │  │ - Particle    │  │ - HUD         │
└───────────────┘  └───────────────┘  └───────────────┘
```

### 核心设计原则

1. **数据驱动**: 通过配置文件控制游戏参数
2. **组件化**: 使用组件组合替代深层继承
3. **对象池**: 复用对象减少内存分配
4. **空间分区**: 使用网格系统优化碰撞检测
5. **分层渲染**: 分离静态和动态内容提升性能
6. **事件驱动**: 系统间通过事件通信

---

## 目录结构

```
vampire-survivors-enhanced/
├── src/                          # 源代码目录
│   ├── core/                     # 核心模块
│   │   ├── AudioManager.js       # 音频管理器（程序化音效）
│   │   ├── AuthManager.js        # 认证管理器
│   │   ├── BatchRenderer.js      # 批量渲染器
│   │   ├── Camera.js             # 相机系统
│   │   ├── Components.js         # ECS 组件定义
│   │   ├── ConfigManager.js      # 配置管理器
│   │   ├── DamageNumberPool.js   # 伤害数字池
│   │   ├── ECS.js                # ECS 框架
│   │   ├── EntityFactory.js      # 实体工厂
│   │   ├── ErrorHandler.js       # 错误处理器
│   │   ├── GameEvents.js         # 游戏事件系统
│   │   ├── GraphicsUpgrade.js    # 图形升级系统
│   │   ├── InputManager.js       # 输入管理器
│   │   ├── LayeredRenderer.js    # 分层渲染器
│   │   ├── PerformanceDashboard.js # 性能仪表板
│   │   ├── Renderer.js           # 渲染器
│   │   ├── ResponsiveCanvas.js   # 响应式画布
│   │   ├── SpriteManager.js      # 精灵管理器
│   │   ├── TerrainRenderer.js    # 地形渲染器
│   │   ├── TimerManager.js       # 定时器管理器
│   │   └── VampireSurvivorsGame.js # 游戏主类
│   │
│   ├── systems/                  # 游戏系统
│   │   ├── AchievementSystem.js  # 成就系统
│   │   ├── AdaptiveMusicSystem.js # 自适应音乐系统
│   │   ├── AmbientParticleSystem.js # 环境粒子系统
│   │   ├── AudioSystem.js        # 音频系统
│   │   ├── BaseSystem.js         # 系统基类
│   │   ├── BossSystem.js         # Boss 系统
│   │   ├── CanvasHUD.js          # Canvas HUD
│   │   ├── ChallengeSystem.js    # 挑战系统
│   │   ├── CodexSystem.js        # 图鉴系统
│   │   ├── CollisionSystem.js    # 碰撞系统
│   │   ├── DynamicEventSystem.js # 动态事件系统
│   │   ├── EnemyAISystem.js      # 敌人 AI 系统
│   │   ├── EnemySystem.js        # 敌人系统
│   │   ├── ExperienceSystem.js   # 经验系统
│   │   ├── FloorItemSystem.js    # 地面物品系统
│   │   ├── FlowStateSystem.js    # 心流状态系统
│   │   ├── GoldSystem.js         # 金币系统
│   │   ├── InventoryOverlaySystem.js # 背包覆盖层
│   │   ├── KillMilestoneSystem.js # 击杀里程碑系统
│   │   ├── LeaderboardSystem.js  # 排行榜系统
│   │   ├── MicroChallengeSystem.js # 微挑战系统
│   │   ├── MovementSystem.js     # 移动系统
│   │   ├── ParticleSystemCore.js # 粒子系统核心
│   │   ├── ParticleSystemECSAdapter.js # 粒子系统 ECS 适配器
│   │   ├── PassiveItemSystem.js  # 被动道具系统
│   │   ├── PersistenceSystem.js  # 持久化系统
│   │   ├── PlayerInputSystem.js  # 玩家输入系统
│   │   ├── ProjectileSystem.js   # 弹道系统
│   │   ├── RaritySystem.js       # 稀有度系统
│   │   ├── RenderSystem.js       # 渲染系统
│   │   ├── RewardsSystem.js      # 奖励系统
│   │   ├── RunSummarySystem.js   # 回合总结系统
│   │   ├── RunTimerSystem.js     # 回合计时系统
│   │   ├── ScreenEffectsSystem.js # 屏幕效果系统
│   │   ├── StatusEffectSystem.js # 状态效果系统
│   │   ├── SynergySystem.js      # 协同系统
│   │   ├── TerrainSystem.js      # 地形系统
│   │   ├── TitleScreenSystem.js  # 标题屏幕系统
│   │   ├── UISystem.js           # UI 系统
│   │   ├── VisualEffectsSystem.js # 视觉效果系统
│   │   ├── WeaponEvolutionSystem.js # 武器进化系统
│   │   └── WeaponSystem.js       # 武器系统
│   │
│   ├── entities/                 # 实体类
│   │   ├── Player.js             # 玩家实体
│   │   ├── Enemy.js              # 敌人实体
│   │   ├── Projectile.js         # 弹道实体
│   │   ├── ExperienceGem.js      # 经验宝石
│   │   ├── ai/                   # AI 相关
│   │   │   └── EnemyAI.js        # 敌人 AI
│   │   ├── enemies/              # 敌人类型
│   │   │   ├── Demon.js          # 恶魔
│   │   │   └── Wraith.js         # 幽灵
│   │   ├── rendering/            # 渲染相关
│   │   │   └── EnemyRenderer.js  # 敌人渲染器
│   │   └── weapons/              # 武器类
│   │       ├── BaseWeapon.js     # 武器基类
│   │       ├── MagicMissile.js   # 魔法飞弹
│   │       ├── Whip.js           # 鞭子
│   │       ├── ThrowingKnife.js  # 飞刀
│   │       ├── LightningChain.js # 闪电链
│   │       ├── GarlicAura.js     # 大蒜光环
│   │       ├── HolyBible.js      # 圣经
│   │       ├── FireWand.js       # 火焰杖
│   │       ├── BoneBoomerang.js  # 骨头回旋镖
│   │       ├── IceShard.js       # 冰晶
│   │       ├── ShadowDagger.js   # 暗影匕首
│   │       └── GreatSword.js     # 大剑
│   │
│   ├── data/                     # 数据定义
│   │   └── characters.js         # 角色数据
│   │
│   ├── ui/                       # UI 组件
│   │   ├── HelpOverlay.js        # 帮助覆盖层
│   │   └── SettingsMenu.js       # 设置菜单
│   │
│   ├── utils/                    # 工具类
│   │   └── MathUtils.js          # 数学工具
│   │
│   ├── debug/                    # 调试工具
│   │   ├── ProjectileDebugger.js # 弹道调试器
│   │   └── ProgressionTelemetry.js # 进度遥测
│   │
│   └── vampireMain.js            # 主入口文件
│
├── configs/                      # 配置文件
│   ├── audio.json                # 音频配置
│   ├── debug.json                # 调试配置
│   ├── enemies.json              # 敌人配置
│   ├── game.json                 # 游戏配置
│   ├── performance.json          # 性能配置
│   ├── player.json               # 玩家配置
│   ├── rendering.json            # 渲染配置
│   └── weapons.json              # 武器配置
│
├── tests/                        # 测试文件
│   ├── setup.js                  # 测试设置
│   ├── audio-manager.test.js     # 音频管理器测试
│   ├── balance-audit.test.js     # 平衡性审计测试
│   ├── balance-regressions.test.js # 平衡性回归测试
│   ├── enemy-system.test.js      # 敌人系统测试
│   ├── juice-effects.test.js     # 果汁效果测试
│   ├── new-features.test.js      # 新功能测试
│   ├── particle-system-core.test.js # 粒子系统测试
│   ├── pooling-regressions.test.js # 对象池回归测试
│   ├── projectile.test.js        # 弹道测试
│   ├── rarity-scoring.test.js    # 稀有度评分测试
│   └── runtime-regressions.test.js # 运行时回归测试
│
├── docs/                         # 文档
│   └── plans/                    # 计划文档
│
├── index.html                    # 主 HTML 文件
├── package.json                  # NPM 配置
├── .eslintrc.json                # ESLint 配置
├── .prettierrc.json              # Prettier 配置
└── README.md                     # 项目说明
```

---

## 核心模块

### 1. VampireSurvivorsGame（游戏主类）

**文件**: `src/core/VampireSurvivorsGame.js`

**职责**: 游戏的核心控制器，负责协调所有系统和游戏状态。

**关键属性**:

```javascript
{
    canvas: HTMLCanvasElement,        // 游戏画布
    ctx: CanvasRenderingContext2D,    // 2D 渲染上下文
    gameState: string,                // 游戏状态（menu/playing/paused/gameOver）
    world: World,                     // ECS 世界
    camera: Camera,                   // 相机系统
    renderer: Renderer,               // 渲染器
    inputManager: InputManager,       // 输入管理器
    audioManager: AudioManager,       // 音频管理器
    systems: Object,                  // 所有游戏系统
    player: Player,                   // 玩家实体
    performanceStats: Object          // 性能统计
}
```

**关键方法**:

| 方法 | 说明 |
|------|------|
| `start()` | 启动游戏主循环 |
| `update(dt)` | 更新游戏逻辑 |
| `render()` | 渲染游戏画面 |
| `gameLoop(timestamp)` | 游戏主循环 |
| `handleKeyDown(key)` | 处理键盘按下事件 |
| `handleKeyUp(key)` | 处理键盘释放事件 |
| `spawnPlayer()` | 生成玩家 |
| `levelUp()` | 处理升级逻辑 |
| `showLevelUpOptions()` | 显示升级选项 |
| `pause()` | 暂停游戏 |
| `resume()` | 恢复游戏 |
| `gameOver()` | 游戏结束 |
| `getDebugInfo()` | 获取调试信息 |

**游戏状态机**:

```
menu → characters → playing → paused → playing
                         ↓
                      levelUp → playing
                         ↓
                      gameOver → summary → menu
```

---

### 2. ECS（实体-组件-系统）

**文件**: `src/core/ECS.js`

**职责**: 提供轻量级的 ECS 框架，用于管理游戏实体。

**核心类**:

#### Entity（实体）

```javascript
class Entity {
    id: number,                    // 唯一标识符
    components: Map<string, Component>, // 组件集合
    active: boolean,               // 是否激活
    tags: Set<string>,             // 标签集合
    
    addComponent(component): Entity
    getComponent(type): Component
    hasComponent(type): boolean
    removeComponent(type): Entity
    addTag(tag): Entity
    hasTag(tag): boolean
    destroy(): void
}
```

#### Component（组件）

```javascript
class Component {
    type: string,                  // 组件类型
    active: boolean,               // 是否激活
    
    reset(): void
    clone(): Component
}
```

#### World（世界）

```javascript
class World {
    entities: Map<number, Entity>, // 实体集合
    systems: System[],             // 系统集合
    
    createEntity(): Entity
    addEntity(entity): void
    removeEntity(id): void
    getEntity(id): Entity
    addSystem(system): void
    removeSystem(name): void
    update(dt): void
    query(...componentTypes): Entity[]
}
```

#### System（系统）

```javascript
class System {
    name: string,                  // 系统名称
    world: World,                  // 所属世界
    enabled: boolean,              // 是否启用
    
    onInit(): void
    onUpdate(dt): void
    onShutdown(): void
}
```

**使用示例**:

```javascript
// 创建实体
const entity = world.createEntity();
entity.addComponent(new TransformComponent(x, y));
entity.addComponent(new HealthComponent(100));
entity.addComponent(new CollisionComponent(radius));

// 查询实体
const enemies = world.query('transform', 'health', 'enemy');
enemies.forEach(enemy => {
    const health = enemy.getComponent('health');
    health.takeDamage(10);
});
```

---

### 3. Camera（相机系统）

**文件**: `src/core/Camera.js`

**职责**: 管理游戏视图，提供跟随、缩放、震动等效果。

**关键属性**:

```javascript
{
    x: number, y: number,          // 相机位置
    width: number, height: number, // 视口尺寸
    zoom: number,                  // 缩放级别
    targetX: number, targetY: number, // 目标位置
    smoothing: number,             // 平滑系数
    leadFactor: number,            // 移动引导系数
    shakeEffect: Object,           // 震动效果
    flashEffect: Object,           // 闪光效果
    effects: Object                // 视觉特效
}
```

**关键方法**:

| 方法 | 说明 |
|------|------|
| `update(dt)` | 更新相机位置和效果 |
| `follow(target)` | 跟随目标 |
| `shake(intensity, duration)` | 触发震动 |
| `flash(color, duration)` | 触发闪光 |
| `screenToWorld(x, y)` | 屏幕坐标转世界坐标 |
| `worldToScreen(x, y)` | 世界坐标转屏幕坐标 |
| `applyTransform(ctx)` | 应用相机变换到渲染上下文 |

**相机效果**:

- **平滑跟随**: 使用插值实现平滑的相机移动
- **移动引导**: 相机根据玩家移动方向提前偏移
- **动态缩放**: 根据游戏强度自动调整缩放
- **屏幕震动**: 多种震动配置文件（subtle/normal/heavy/massive）
- **视觉特效**: 色差、模糊、扭曲、暗角等

---

### 4. AudioManager（音频管理器）

**文件**: `src/core/AudioManager.js`

**职责**: 程序化生成所有游戏音效，无外部音频文件依赖。

**核心特性**:

- **100% 程序化**: 使用 Web Audio API 合成所有音效
- **分离混音总线**: 独立的 SFX 和音乐总线，自动闪避
- **声音池**: 16 个声音通道，优先级抢占
- **疲劳控制**: 自动降低高频疲劳
- **自适应音乐**: 根据游戏强度动态调整

**声音家族**:

```javascript
{
    projectile: 'magicMissile',    // 投射物
    melee: 'whipCrack',            // 近战
    fireball: 'fireballLaunch',    // 火球
    lightning: 'lightningStrike',  // 闪电
    aura: 'garlicPulse',           // 光环
    orbital: 'orbiterWhoosh',      // 轨道武器
    enemyDeath: 'enemyDeath',      // 敌人死亡
    experienceGain: 'experienceGain', // 获得经验
    levelUp: 'levelUp',            // 升级
    criticalHit: 'criticalHit',    // 暴击
    uiHover: 'uiHover',            // UI 悬停
    uiSelect: 'uiSelect'           // UI 选择
}
```

**关键方法**:

| 方法 | 说明 |
|------|------|
| `playSound(alias, options)` | 播放音效 |
| `playMusic(track)` | 播放背景音乐 |
| `stopMusic()` | 停止背景音乐 |
| `setMasterVolume(v)` | 设置主音量 |
| `setSoundVolume(v)` | 设置音效音量 |
| `setMusicVolume(v)` | 设置音乐音量 |
| `updateIntensity(intensity)` | 更新游戏强度 |
| `getMixTelemetry()` | 获取混音遥测数据 |

**音频参数**:

- **主音量**: 0.8
- **音效音量**: 0.5
- **音乐音量**: 0.35
- **最大声音数**: 16
- **采样率**: 44100 Hz

---

### 5. InputManager（输入管理器）

**文件**: `src/core/InputManager.js`

**职责**: 处理键盘、鼠标和触摸输入。

**支持的输入**:

| 输入类型 | 事件 | 说明 |
|---------|------|------|
| 键盘 | keyDown | 按键按下 |
| 键盘 | keyUp | 按键释放 |
| 鼠标 | mouseMove | 鼠标移动 |
| 鼠标 | click | 鼠标点击 |
| 触摸 | touchStart | 触摸开始 |
| 触摸 | touchMove | 触摸移动 |
| 触摸 | touchEnd | 触摸结束 |

**使用示例**:

```javascript
const input = new InputManager(canvas);

input.on('keyDown', (key) => {
    if (key === 'w') player.moveUp();
});

input.on('click', (e) => {
    const worldPos = camera.screenToWorld(e.x, e.y);
    player.attack(worldPos);
});
```

---

### 6. Renderer（渲染器）

**文件**: `src/core/Renderer.js`

**职责**: 管理游戏画面的渲染。

**渲染流程**:

```
1. 清空画布
2. 应用相机变换
3. 渲染地形
4. 渲染实体（敌人、玩家、弹道、宝石）
5. 渲染粒子效果
6. 渲染 UI
7. 渲染后处理效果
```

**关键方法**:

| 方法 | 说明 |
|------|------|
| `clear()` | 清空画布 |
| `beginFrame()` | 开始新帧 |
| `endFrame()` | 结束当前帧 |
| `renderEntity(entity)` | 渲染实体 |
| `renderParticle(particle)` | 渲染粒子 |
| `renderUI(ui)` | 渲染 UI |

---

### 7. SpriteManager（精灵管理器）

**文件**: `src/core/SpriteManager.js`

**职责**: 程序化生成和管理游戏精灵。

**精灵类型**:

- **玩家精灵**: 13+ 种程序化生成的角色
- **敌人精灵**: 基础敌人、精英敌人、Boss
- **武器精灵**: 各种武器的视觉效果
- **道具精灵**: 经验宝石、金币、道具

**关键方法**:

| 方法 | 说明 |
|------|------|
| `generateSprite(type, config)` | 生成精灵 |
| `getSprite(id)` | 获取精灵 |
| `cacheSprite(id, sprite)` | 缓存精灵 |
| `clearCache()` | 清空缓存 |

**性能优化**:

- **精灵缓存**: 避免重复生成
- **批量渲染**: 合并相同精灵的渲染调用
- **LOD 系统**: 根据距离调整细节级别

---

## 游戏系统

### 1. EnemySystem（敌人系统）

**文件**: `src/systems/EnemySystem.js`

**职责**: 管理敌人的生成、AI 和死亡。

**敌人类型**:

| 类型 | 生命值 | 速度 | 伤害 | 经验 | 特点 |
|------|--------|------|------|------|------|
| basic | 28 | 50 | 11 | 5 | 基础敌人 |
| fast | 20 | 100 | 9 | 4 | 快速但脆弱 |
| tank | 70 | 30 | 27 | 12 | 高血量低速度 |
| ranged | 24 | 40 | 11 | 8 | 远程攻击 |
| wraith | - | - | - | - | 幽灵，可穿墙 |
| demon | - | - | - | - | 恶魔，强力敌人 |
| elite | - | - | - | - | 精英，特殊能力 |
| berserker | - | - | - | - | 狂暴者，越战越强 |
| summoner | - | - | - | - | 召唤者，召唤小怪 |
| juggernaut | - | - | - | - | 巨无霸，超高血量 |

**生成机制**:

```javascript
{
    spawnRate: 1.8,                // 每秒生成敌人数量
    spawnDistance: 350,            // 生成距离
    despawnDistance: 600,          // 消失距离
    maxActiveEnemies: 140,         // 最大活跃敌人
    eliteSpawnChance: 0.08         // 精英生成概率
}
```

**波次系统**:

```javascript
{
    currentWave: 1,                // 当前波次
    waveDuration: 40,              // 波次持续时间
    waveEnemyTarget: 0,            // 波次目标敌人数量
    waveEnemiesKilled: 0,          // 已击杀敌人数量
    waveInProgress: false,         // 波次进行中
    waveComplete: false            // 波次完成
}
```

**难度缩放**:

```javascript
{
    difficultyMultiplier: 1.0,     // 难度倍数
    performanceTracking: {         // 性能追踪
        playerHealthAverage: 1.0,
        timeSinceLastDamage: 0,
        complacencyMultiplier: 1.0
    }
}
```

---

### 2. WeaponSystem（武器系统）

**文件**: `src/systems/WeaponSystem.js`

**职责**: 管理武器的行为、升级和弹道创建。

**武器列表**:

| 武器 | 类型 | 伤害 | 冷却 | 特点 |
|------|------|------|------|------|
| 魔法飞弹 | 追踪 | 7 | 1.0s | 自动追踪敌人 |
| 鞭子 | 弧形 | 10 | 0.8s | 弧形攻击多个敌人 |
| 飞刀 | 穿透 | 8 | 0.5s | 快速穿透敌人 |
| 闪电链 | 连锁 | 15 | 2.0s | 连锁多个敌人 |
| 大蒜光环 | 光环 | 5 | 0.3s | 持续伤害附近敌人 |
| 圣经 | 轨道 | 12 | 3.0s | 环绕玩家旋转 |
| 火焰杖 | 爆炸 | 20 | 2.5s | 爆炸范围伤害 |
| 骨头回旋镖 | 回旋 | 9 | 1.5s | 往返伤害 |
| 冰晶 | 冻结 | 11 | 1.8s | 冻结敌人 |
| 暗影匕首 | 传送 | 25 | 3.0s | 传送至敌人 |
| 大剑 | 近战 | 18 | 1.2s | 近战攻防双修 |

**武器属性**:

```javascript
{
    damage: number,                // 伤害
    cooldown: number,              // 冷却时间
    range: number,                 // 范围
    speed: number,                 // 速度
    duration: number,              // 持续时间
    area: number,                  // 范围倍数
    projectiles: number,           // 额外弹道数
    piercing: number               // 穿透数
}
```

**武器进化**:

```javascript
// 魔法飞弹 + 冰冻宝石 = 冰霜风暴
// 鞭子 + 火焰宝石 = 烈焰鞭笞
// 飞刀 + 雷电宝石 = 雷霆飞刀
// ...
```

---

### 3. CollisionSystem（碰撞系统）

**文件**: `src/systems/CollisionSystem.js`

**职责**: 检测和处理实体间的碰撞。

**碰撞类型**:

| 类型 A | 类型 B | 结果 |
|--------|--------|------|
| 玩家 | 敌人 | 玩家受伤 |
| 玩家弹道 | 敌人 | 敌人受伤 |
| 敌人弹道 | 玩家 | 玩家受伤 |
| 玩家 | 经验宝石 | 获得经验 |
| 玩家 | 道具 | 获得道具 |

**空间分区**:

```javascript
{
    spatialGrid: Map,              // 空间网格
    gridSize: 64,                  // 网格尺寸
    broadPhaseChecks: 0,           // 宽相位检查次数
    narrowPhaseChecks: 0,          // 窄相位检查次数
    collisionsDetected: 0          // 检测到的碰撞数
}
```

**碰撞检测流程**:

```
1. 更新空间网格
2. 宽相位检测（网格查询）
3. 窄相位检测（精确碰撞）
4. 处理碰撞响应
5. 发射碰撞事件
```

---

### 4. ExperienceSystem（经验系统）

**文件**: `src/systems/ExperienceSystem.js`

**职责**: 管理经验宝石的生成、收集和升级。

**经验宝石类型**:

| 类型 | 经验值 | 颜色 | 大小 |
|------|--------|------|------|
| small | 5 | 绿色 | 小 |
| medium | 15 | 蓝色 | 中 |
| large | 25 | 紫色 | 大 |
| rare | 50 | 金色 | 大（发光） |

**收集机制**:

```javascript
{
    magnetRange: 80,               // 磁铁范围
    autoCollectRange: 25,          // 自动收集范围
    globalMagnetTimer: 0,          // 全局磁铁计时器
    areaMagnetRadius: 0,           // 区域磁铁半径
    areaMagnetTimer: 0             // 区域磁铁计时器
}
```

**升级系统**:

```javascript
// 升级所需经验公式
experienceToNext = level * 100 + (level - 1) * 50

// 升级奖励
levelUp() {
    this.level++;
    this.health = maxHealth * 0.35; // 恢复 35% 生命
    this.showLevelUpOptions();      // 显示升级选项
}
```

---

### 5. ParticleSystemCore（粒子系统）

**文件**: `src/systems/ParticleSystemCore.js`

**职责**: 管理游戏中的粒子效果。

**粒子类型**:

- **爆炸粒子**: 敌人死亡、爆炸效果
- **血液粒子**: 受伤效果
- **火花粒子**: 暴击效果
- **升级粒子**: 升级特效
- **环境粒子**: 背景氛围

**性能优化**:

```javascript
{
    maxParticles: 15,              // 最大粒子数（优化后）
    particlePool: [],              // 粒子池
    activeParticles: [],           // 活跃粒子
    qualitySettings: {             // 质量设置
        particleReduction: 1.0,
        effectsReduction: 1.0
    }
}
```

---

### 6. FlowStateSystem（心流状态系统）

**文件**: `src/systems/FlowStateSystem.js`

**职责**: 动态调整游戏难度，保持玩家在心流通道中。

**心流模型**:

```
挑战度
  ↑
  │    ╱───── 心流通道
  │   ╱
  │  ╱
  │ ╱
  │╱
  └──────────→ 技能
```

**难度调整**:

```javascript
{
    playerPerformance: {           // 玩家表现
        healthRatio: 1.0,          // 生命值比例
        damageDealt: 0,            // 造成伤害
        damageTaken: 0,            // 受到伤害
        killRate: 0                // 击杀速率
    },
    difficultyAdjustment: {        // 难度调整
        enemyHealthMultiplier: 1.0,
        enemyDamageMultiplier: 1.0,
        spawnRateMultiplier: 1.0
    }
}
```

---

### 7. AchievementSystem（成就系统）

**文件**: `src/systems/AchievementSystem.js`

**职责**: 追踪和奖励玩家成就。

**成就类型**:

- **击杀成就**: 击杀特定数量的敌人
- **生存成就**: 存活特定时间
- **武器成就**: 使用特定武器达到一定等级
- **角色成就**: 使用特定角色完成游戏
- **挑战成就**: 完成特定挑战

**成就数据结构**:

```javascript
{
    id: string,                    // 成就 ID
    name: string,                  // 成就名称
    description: string,           // 成就描述
    icon: string,                  // 成就图标
    category: string,              // 成就类别
    requirement: {                 // 完成条件
        type: string,
        target: number,
        current: number
    },
    reward: {                      // 奖励
        gold: number,
        unlocks: string[]
    },
    completed: boolean,            // 是否完成
    completedAt: number            // 完成时间
}
```

---

### 8. AdaptiveMusicSystem（自适应音乐系统）

**文件**: `src/systems/AdaptiveMusicSystem.js`

**职责**: 根据游戏强度动态调整背景音乐。

**音乐层次**:

```javascript
{
    intensity: 0.0,                // 游戏强度 (0-1)
    layers: {                      // 音乐层次
        ambient: { volume: 0.3 },  // 环境层
        rhythm: { volume: 0.0 },   // 节奏层
        melody: { volume: 0.0 },   // 旋律层
        harmony: { volume: 0.0 },  // 和声层
        percussion: { volume: 0.0 }// 打击层
    }
}
```

**强度计算**:

```javascript
intensity = (
    enemyCount * 0.3 +
    damageTaken * 0.2 +
    killRate * 0.2 +
    bossActive * 0.3
) / maxExpectedIntensity
```

---

### 9. PersistenceSystem（持久化系统）

**文件**: `src/systems/PersistenceSystem.js`

**职责**: 管理游戏数据的保存和加载。

**保存数据**:

```javascript
{
    player: {                      // 玩家数据
        level: number,
        experience: number,
        gold: number
    },
    unlocks: {                     // 解锁内容
        characters: string[],
        weapons: string[],
        achievements: string[]
    },
    statistics: {                  // 统计数据
        totalKills: number,
        totalPlayTime: number,
        highestLevel: number,
        longestSurvival: number
    },
    settings: {                    // 设置
        audio: Object,
        video: Object,
        controls: Object
    }
}
```

**存储方式**:

- **本地存储**: localStorage
- **云存储**: 可选的云端同步

---

### 10. BossSystem（Boss 系统）

**文件**: `src/systems/BossSystem.js`

**职责**: 管理 Boss 的生成和行为。

**Boss 类型**:

| Boss | 生命值 | 伤害 | 特殊能力 | 出现波次 |
|------|--------|------|----------|----------|
| 巨型蝙蝠 | 500 | 30 | 召唤小蝙蝠 | 5 |
| 死灵法师 | 800 | 40 | 召唤骷髅 | 10 |
| 恶魔领主 | 1200 | 50 | 火焰风暴 | 15 |
| 吸血鬼王 | 2000 | 60 | 吸血、传送 | 20 |

**Boss 机制**:

```javascript
{
    bossActive: false,             // Boss 是否活跃
    currentBoss: null,             // 当前 Boss
    bossSpawnTimer: 0,             // Boss 生成计时器
    bossSpawnInterval: 300,        // Boss 生成间隔（秒）
    bossWarningDuration: 5,        // Boss 警告持续时间
}
```

---

## 实体系统

### 1. Player（玩家实体）

**文件**: `src/entities/Player.js`

**职责**: 管理玩家的状态、输入和渲染。

**核心属性**:

```javascript
{
    // 位置
    x: number, y: number,
    velocity: { x: number, y: number },
    
    // 生命
    maxHealth: 500,
    health: 500,
    
    // 等级
    level: 1,
    experience: 0,
    experienceToNext: 100,
    
    // 属性
    stats: {
        damage: 1.0,               // 伤害倍数
        speed: 1.0,                // 速度倍数
        health: 1.0,               // 生命倍数
        luck: 1.0,                 // 幸运倍数
        area: 1.0,                 // 范围倍数
        cooldown: 1.0,             // 冷却倍数
        duration: 1.0,             // 持续时间倍数
        projectiles: 0             // 额外弹道
    },
    
    // 武器
    weapons: Map,                  // 武器集合
    maxWeapons: 6,                 // 最大武器数
    
    // 连击系统
    combo: {
        count: 0,                  // 连击数
        timer: 0,                  // 连击计时器
        timeWindow: 3.0,           // 连击时间窗口
        multiplier: 1.0            // 连击倍数
    },
    
    // 能力
    powerUps: {
        invincible: { active: false },
        speedBoost: { active: false },
        damageBoost: { active: false },
        magnetBoost: { active: false },
        fireRate: { active: false }
    },
    
    // 绝望模式
    desperationMode: {
        active: false,
        speedMultiplier: 1.15,
        damageMultiplier: 1.15,
        magnetRangeMultiplier: 1.5
    }
}
```

**关键方法**:

| 方法 | 说明 |
|------|------|
| `update(dt)` | 更新玩家状态 |
| `move(direction)` | 移动玩家 |
| `takeDamage(amount)` | 受到伤害 |
| `heal(amount)` | 恢复生命 |
| `addExperience(amount)` | 增加经验 |
| `levelUp()` | 升级 |
| `addWeapon(weapon)` | 添加武器 |
| `removeWeapon(weapon)` | 移除武器 |
| `addPowerUp(powerUp)` | 添加能力 |
| `removePowerUp(powerUp)` | 移除能力 |
| `isAlive()` | 是否存活 |
| `render(ctx)` | 渲染玩家 |

---

### 2. Enemy（敌人实体）

**文件**: `src/entities/Enemy.js`

**职责**: 管理敌人的状态和行为。

**核心属性**:

```javascript
{
    // 位置
    x: number, y: number,
    velocity: { x: number, y: number },
    
    // 类型
    type: string,                  // 敌人类型
    
    // 生命
    maxHealth: number,
    health: number,
    
    // 属性
    speed: number,
    damage: number,
    size: number,
    expReward: number,
    
    // AI
    target: Entity,                // 目标
    attackRange: number,           // 攻击范围
    attackCooldown: number,        // 攻击冷却
    
    // 状态
    active: boolean,               // 是否激活
    dying: boolean,                // 是否死亡
    freezeTimer: number,           // 冻结计时器
    
    // 精英属性
    isBerserk: boolean,            // 是否狂暴
    eliteAbility: string,          // 精英能力
    shieldHits: number,            // 护盾命中数
}
```

**敌人 AI**:

```javascript
// 基础 AI 状态
states = {
    idle: 'idle',                  // 空闲
    chase: 'chase',                // 追击
    attack: 'attack',              // 攻击
    flee: 'flee',                  // 逃跑
    strafe: 'strafe'               // 环绕
}

// AI 行为树
updateAI(dt) {
    if (distanceToPlayer < attackRange) {
        state = 'attack';
    } else if (distanceToPlayer < detectRange) {
        state = 'chase';
    } else {
        state = 'idle';
    }
}
```

---

### 3. Projectile（弹道实体）

**文件**: `src/entities/Projectile.js`

**职责**: 管理武器弹道的行为。

**核心属性**:

```javascript
{
    // 位置
    x: number, y: number,
    vx: number, vy: number,        // 速度
    
    // 属性
    damage: number,                // 伤害
    piercing: number,              // 穿透数
    lifetime: number,              // 生命周期
    owner: Entity,                 // 所有者
    
    // 状态
    active: boolean,               // 是否激活
    pierced: number,               // 已穿透数
    
    // 视觉效果
    color: string,                 // 颜色
    size: number,                  // 大小
    trail: Array                   // 尾迹
}
```

**弹道类型**:

| 类型 | 行为 | 特点 |
|------|------|------|
| 直线 | 直线飞行 | 基础弹道 |
| 追踪 | 自动追踪敌人 | 魔法飞弹 |
| 弧形 | 抛物线轨迹 | 火焰杖 |
| 回旋 | 返回起点 | 骨头回旋镖 |
| 轨道 | 环绕玩家 | 圣经 |
| 光环 | 固定范围 | 大蒜光环 |

---

### 4. ExperienceGem（经验宝石）

**文件**: `src/entities/ExperienceGem.js`

**职责**: 管理经验宝石的行为。

**核心属性**:

```javascript
{
    // 位置
    x: number, y: number,
    
    // 属性
    value: number,                 // 经验值
    type: string,                  // 宝石类型
    
    // 状态
    active: boolean,               // 是否激活
    magnetized: boolean,           // 是否被磁化
    
    // 视觉效果
    color: string,                 // 颜色
    size: number,                  // 大小
    glow: number                   // 发光强度
}
```

**行为**:

```javascript
update(dt) {
    // 检查是否在磁铁范围内
    if (distanceToPlayer < magnetRange) {
        magnetized = true;
    }
    
    // 如果被磁化，向玩家移动
    if (magnetized) {
        moveTowards(player, speed);
    }
    
    // 检查是否被收集
    if (distanceToPlayer < autoCollectRange) {
        collect();
    }
}
```

---

## 武器系统

### 武器基类

**文件**: `src/entities/weapons/BaseWeapon.js`

**职责**: 所有武器的基类，定义武器的通用接口。

**核心属性**:

```javascript
{
    // 标识
    id: string,                    // 武器 ID
    name: string,                  // 武器名称
    description: string,           // 武器描述
    type: string,                  // 武器类型
    
    // 基础属性
    baseStats: {
        damage: number,            // 伤害
        cooldown: number,          // 冷却时间
        range: number,             // 范围
        speed: number,             // 速度
        duration: number,          // 持续时间
        area: number,              // 范围倍数
        projectiles: number,       // 弹道数
        piercing: number           // 穿透数
    },
    
    // 当前属性
    level: number,                 // 当前等级
    currentStats: Object,          // 当前属性
    
    // 冷却
    cooldownTimer: number,         // 冷却计时器
    ready: boolean,                // 是否就绪
    
    // 自动瞄准
    autoTarget: boolean,           // 是否自动瞄准
    targetingRange: number,        // 瞄准范围
    
    // 进化
    canEvolve: boolean,            // 是否可进化
    evolutionRequirements: Object, // 进化要求
    evolutionResult: string        // 进化结果
}
```

**关键方法**:

| 方法 | 说明 |
|------|------|
| `update(dt)` | 更新武器状态 |
| `shouldFire()` | 是否应该开火 |
| `fire()` | 开火 |
| `upgrade()` | 升级武器 |
| `canEvolve()` | 是否可以进化 |
| `evolve()` | 进化武器 |

---

### 武器实现

#### 1. MagicMissile（魔法飞弹）

**文件**: `src/entities/weapons/MagicMissile.js`

**特点**: 自动追踪最近的敌人

```javascript
{
    damage: 7,
    cooldown: 1.0,
    speed: 300,
    range: 400,
    tracking: true,                // 追踪能力
    trackingStrength: 0.1          // 追踪强度
}
```

#### 2. Whip（鞭子）

**文件**: `src/entities/weapons/Whip.js`

**特点**: 弧形攻击，可击中多个敌人

```javascript
{
    damage: 10,
    cooldown: 0.8,
    range: 120,
    arc: Math.PI / 2,              // 攻击弧度
    width: 40                      // 攻击宽度
}
```

#### 3. ThrowingKnife（飞刀）

**文件**: `src/entities/weapons/ThrowingKnife.js`

**特点**: 快速，可穿透敌人

```javascript
{
    damage: 8,
    cooldown: 0.5,
    speed: 500,
    piercing: 2,                   // 穿透数
    range: 600
}
```

#### 4. LightningChain（闪电链）

**文件**: `src/entities/weapons/LightningChain.js`

**特点**: 连锁多个敌人

```javascript
{
    damage: 15,
    cooldown: 2.0,
    chainCount: 3,                 // 连锁数
    chainRange: 150,               // 连锁范围
    range: 300
}
```

#### 5. GarlicAura（大蒜光环）

**文件**: `src/entities/weapons/GarlicAura.js`

**特点**: 持续伤害附近敌人

```javascript
{
    damage: 5,
    cooldown: 0.3,
    radius: 100,                   // 光环半径
    knockback: 5                   // 击退效果
}
```

#### 6. HolyBible（圣经）

**文件**: `src/entities/weapons/HolyBible.js`

**特点**: 环绕玩家旋转

```javascript
{
    damage: 12,
    cooldown: 3.0,
    orbitRadius: 120,              // 轨道半径
    orbitSpeed: 2.0,               // 轨道速度
    count: 2                       // 圣经数量
}
```

#### 7. FireWand（火焰杖）

**文件**: `src/entities/weapons/FireWand.js`

**特点**: 发射火球，爆炸范围伤害

```javascript
{
    damage: 20,
    cooldown: 2.5,
    speed: 250,
    explosionRadius: 80,           // 爆炸半径
    burnDuration: 3.0,             // 燃烧持续时间
    burnDamage: 5                  // 燃烧伤害
}
```

#### 8. BoneBoomerang（骨头回旋镖）

**文件**: `src/entities/weapons/BoneBoomerang.js`

**特点**: 投掷后返回，往返都能击中

```javascript
{
    damage: 9,
    cooldown: 1.5,
    speed: 300,
    range: 400,
    returnSpeed: 400,              // 返回速度
    piercing: Infinity             // 无限穿透
}
```

#### 9. IceShard（冰晶）

**文件**: `src/entities/weapons/IceShard.js`

**特点**: 冻结敌人

```javascript
{
    damage: 11,
    cooldown: 1.8,
    speed: 200,
    freezeDuration: 2.0,           // 冻结持续时间
    freezeChance: 0.5              // 冻结概率
}
```

#### 10. ShadowDagger（暗影匕首）

**文件**: `src/entities/weapons/ShadowDagger.js`

**特点**: 传送至敌人，造成爆发伤害

```javascript
{
    damage: 25,
    cooldown: 3.0,
    teleportRange: 300,            // 传送范围
    burstDamage: 50,               // 爆发伤害
    invulnerableDuration: 0.5      // 无敌持续时间
}
```

#### 11. GreatSword（大剑）

**文件**: `src/entities/weapons/GreatSword.js`

**特点**: 近战攻防双修

```javascript
{
    damage: 18,
    cooldown: 1.2,
    range: 80,
    arc: Math.PI / 3,              // 攻击弧度
    damageReduction: 0.2,          // 减伤效果
    knockback: 10                  // 击退效果
}
```

---

## UI 系统

### 1. CanvasHUD

**文件**: `src/systems/CanvasHUD.js`

**职责**: 在 Canvas 上渲染游戏 HUD。

**HUD 元素**:

- **生命值条**: 显示当前生命值
- **经验值条**: 显示当前经验和升级进度
- **等级显示**: 显示当前等级
- **武器图标**: 显示当前武器
- **计时器**: 显示游戏时间
- **击杀数**: 显示击杀敌人数量
- **连击显示**: 显示当前连击

**渲染层级**:

```
1. 背景层
2. 生命值/经验值条
3. 武器图标
4. 文本信息
5. 特殊效果
```

---

### 2. SettingsMenu（设置菜单）

**文件**: `src/ui/SettingsMenu.js`

**职责**: 管理游戏设置。

**设置类别**:

#### 音频设置

```javascript
{
    masterVolume: 0.8,             // 主音量
    musicVolume: 0.35,             // 音乐音量
    sfxVolume: 0.5,                // 音效音量
    musicEnabled: true,            // 音乐开关
    sfxEnabled: true               // 音效开关
}
```

#### 视频设置

```javascript
{
    quality: 'high',               // 质量级别（low/medium/high）
    particlesEnabled: true,        // 粒子效果
    screenShake: true,             // 屏幕震动
    flashEffects: true,            // 闪光效果
    showFPS: false,                // 显示帧率
    fullscreen: false              // 全屏
}
```

#### 控制设置

```javascript
{
    keyBindings: {
        up: 'w',
        down: 's',
        left: 'a',
        right: 'd',
        pause: 'escape',
        settings: 'f1'
    },
    mouseSensitivity: 1.0,         // 鼠标灵敏度
    invertY: false                 // 反转 Y 轴
}
```

---

### 3. HelpOverlay（帮助覆盖层）

**文件**: `src/ui/HelpOverlay.js`

**职责**: 显示游戏帮助信息。

**帮助内容**:

- **控制说明**: 键盘和鼠标控制
- **游戏机制**: 武器、升级、经验
- **武器说明**: 各种武器的特点
- **敌人类型**: 各种敌人的特点
- **快捷键**: 游戏快捷键

---

## 配置系统

### 配置文件结构

**目录**: `configs/`

#### 1. game.json（游戏配置）

```json
{
    "gameplay": {
        "startingLevel": 1,
        "maxLevel": 100,
        "startingHealth": 500,
        "startingWeapons": ["magic_missile"],
        "maxWeapons": 6
    },
    "difficulty": {
        "baseSpawnRate": 1.8,
        "maxEnemies": 140,
        "eliteChance": 0.08,
        "bossInterval": 300
    },
    "economy": {
        "goldMultiplier": 1.0,
        "experienceMultiplier": 1.0,
        "dropRateMultiplier": 1.0
    }
}
```

#### 2. player.json（玩家配置）

```json
{
    "baseStats": {
        "health": 500,
        "speed": 100,
        "damage": 1.0,
        "luck": 1.0,
        "area": 1.0,
        "cooldown": 1.0
    },
    "levelUp": {
        "healthPerLevel": 50,
        "experienceBase": 100,
        "experienceMultiplier": 1.5
    },
    "combo": {
        "timeWindow": 3.0,
        "multiplierStep": 0.1,
        "maxMultiplier": 3.0
    }
}
```

#### 3. weapons.json（武器配置）

```json
{
    "magic_missile": {
        "baseDamage": 7,
        "baseCooldown": 1.0,
        "baseSpeed": 300,
        "baseRange": 400,
        "upgradeDamage": 2,
        "upgradeCooldown": -0.05,
        "maxLevel": 8
    },
    "whip": {
        "baseDamage": 10,
        "baseCooldown": 0.8,
        "baseRange": 120,
        "arc": 1.57,
        "upgradeDamage": 3,
        "upgradeCooldown": -0.04,
        "maxLevel": 8
    }
}
```

#### 4. enemies.json（敌人配置）

```json
{
    "basic": {
        "health": 28,
        "speed": 50,
        "damage": 11,
        "experience": 5,
        "color": "#FF6B6B"
    },
    "fast": {
        "health": 20,
        "speed": 100,
        "damage": 9,
        "experience": 4,
        "color": "#4ECDC4"
    },
    "tank": {
        "health": 70,
        "speed": 30,
        "damage": 27,
        "experience": 12,
        "color": "#45B7D1"
    }
}
```

#### 5. audio.json（音频配置）

```json
{
    "masterVolume": 0.8,
    "musicVolume": 0.35,
    "sfxVolume": 0.5,
    "maxVoices": 16,
    "throttleIntervals": {
        "magicMissile": 34,
        "whipCrack": 45,
        "enemyDeath": 38
    },
    "reverb": {
        "enabled": true,
        "duration": 1.5,
        "decay": 2.0
    }
}
```

#### 6. performance.json（性能配置）

```json
{
    "targetFPS": 60,
    "maxParticles": 15,
    "maxProjectiles": 100,
    "maxEnemies": 140,
    "spatialGridSize": 64,
    "adaptiveQuality": {
        "enabled": true,
        "checkInterval": 1000,
        "thresholds": {
            "low": 30,
            "medium": 45,
            "high": 60
        }
    }
}
```

---

## 调试工具

### 1. PerformanceDashboard（性能仪表板）

**文件**: `src/core/PerformanceDashboard.js`

**职责**: 实时监控游戏性能。

**监控指标**:

```javascript
{
    fps: number,                   // 帧率
    frameTime: number,             // 帧时间
    entityCount: number,           // 实体数量
    projectileCount: number,       // 弹道数量
    enemyCount: number,            // 敌人数量
    particleCount: number,         // 粒子数量
    memoryUsage: number,           // 内存使用
    drawCalls: number,             // 绘制调用
    collisionChecks: number        // 碰撞检查
}
```

**使用方法**:

```javascript
// 按 F2 键切换性能仪表板
// 或在游戏中调用
game.performanceDashboard.toggle();
```

---

### 2. ProjectileDebugger（弹道调试器）

**文件**: `src/debug/ProjectileDebugger.js`

**职责**: 调试弹道行为。

**功能**:

- 显示弹道轨迹
- 显示碰撞盒
- 显示弹道属性
- 暂停/恢复弹道

**使用方法**:

```javascript
// 按 F4 或 G 键切换调试模式
// 或在游戏中调用
game.projectileDebugger.toggle();
```

---

### 3. ProgressionTelemetry（进度遥测）

**文件**: `src/debug/ProgressionTelemetry.js`

**职责**: 追踪游戏进度数据。

**追踪数据**:

```javascript
{
    runHistory: Array,             // 回合历史
    averageSurvivalTime: number,   // 平均生存时间
    favoriteWeapons: Map,          // 最喜欢的武器
    achievementProgress: Map,      // 成就进度
    difficultyCurve: Array         // 难度曲线
}
```

---

## 测试体系

### 测试框架

**框架**: Jest 30.3.0  
**环境**: jsdom  
**覆盖率工具**: Istanbul

### 测试类型

#### 1. 单元测试

测试单个函数或类。

```javascript
// tests/player.test.js
describe('Player', () => {
    test('should initialize with correct health', () => {
        const player = new Player(mockGame, 0, 0);
        expect(player.health).toBe(500);
    });
    
    test('should take damage correctly', () => {
        const player = new Player(mockGame, 0, 0);
        player.takeDamage(100);
        expect(player.health).toBe(400);
    });
});
```

#### 2. 集成测试

测试多个模块的协作。

```javascript
// tests/game-loop.test.js
describe('Game Loop', () => {
    test('should update all systems', () => {
        const game = new VampireSurvivorsGame(canvas, config);
        game.start();
        
        game.update(0.016);
        
        expect(game.systems.enemy.updateCalled).toBe(true);
        expect(game.systems.projectile.updateCalled).toBe(true);
    });
});
```

#### 3. 回归测试

确保修复的 bug 不会再次出现。

```javascript
// tests/runtime-regressions.test.js
describe('Runtime Regressions', () => {
    test('should not crash when enemy dies', () => {
        const enemy = new Enemy(mockGame, 0, 0, 'basic');
        enemy.health = 0;
        
        expect(() => enemy.die()).not.toThrow();
    });
});
```

#### 4. 平衡性测试

确保游戏平衡性。

```javascript
// tests/balance-audit.test.js
describe('Balance Audit', () => {
    test('weapons should have balanced DPS', () => {
        const weapons = getAllWeapons();
        const dpsValues = weapons.map(w => w.damage / w.cooldown);
        
        const avgDPS = average(dpsValues);
        const variance = variance(dpsValues);
        
        expect(variance / avgDPS).toBeLessThan(0.3);
    });
});
```

### 运行测试

```bash
# 运行所有测试
npm test

# 监听模式
npm run test:watch

# 生成覆盖率报告
npm run test:coverage

# 运行特定测试
npx jest player.test.js
```

### 测试覆盖率

**目标覆盖率**: 80%+

**覆盖范围**:

- 核心模块: 90%+
- 游戏系统: 85%+
- 实体类: 80%+
- 工具类: 95%+

---

## 性能优化

### 1. 对象池（Object Pooling）

**目的**: 减少内存分配和垃圾回收。

**实现**:

```javascript
class ProjectilePool {
    constructor() {
        this.pool = [];
        this.active = [];
    }
    
    get() {
        let obj = this.pool.pop();
        if (!obj) {
            obj = new Projectile();
        }
        this.active.push(obj);
        return obj;
    }
    
    release(obj) {
        const index = this.active.indexOf(obj);
        if (index > -1) {
            this.active.splice(index, 1);
            obj.reset();
            this.pool.push(obj);
        }
    }
}
```

**使用场景**:

- 弹道对象
- 粒子效果
- 敌人实体
- 经验宝石

---

### 2. 空间分区（Spatial Partitioning）

**目的**: 优化碰撞检测。

**实现**:

```javascript
class SpatialGrid {
    constructor(gridSize) {
        this.gridSize = gridSize;
        this.grid = new Map();
    }
    
    clear() {
        this.grid.clear();
    }
    
    insert(entity) {
        const cellX = Math.floor(entity.x / this.gridSize);
        const cellY = Math.floor(entity.y / this.gridSize);
        const key = `${cellX},${cellY}`;
        
        if (!this.grid.has(key)) {
            this.grid.set(key, []);
        }
        this.grid.get(key).push(entity);
    }
    
    query(x, y, radius) {
        const results = [];
        const minCellX = Math.floor((x - radius) / this.gridSize);
        const maxCellX = Math.floor((x + radius) / this.gridSize);
        const minCellY = Math.floor((y - radius) / this.gridSize);
        const maxCellY = Math.floor((y + radius) / this.gridSize);
        
        for (let cellX = minCellX; cellX <= maxCellX; cellX++) {
            for (let cellY = minCellY; cellY <= maxCellY; cellY++) {
                const key = `${cellX},${cellY}`;
                const cell = this.grid.get(key);
                if (cell) {
                    results.push(...cell);
                }
            }
        }
        return results;
    }
}
```

---

### 3. 分层渲染（Layered Rendering）

**目的**: 减少重绘区域，提升渲染性能。

**实现**:

```javascript
class LayeredRenderer {
    constructor(canvas) {
        this.layers = {
            background: this.createLayer(),
            terrain: this.createLayer(),
            entities: this.createLayer(),
            effects: this.createLayer(),
            ui: this.createLayer()
        };
    }
    
    createLayer() {
        const canvas = document.createElement('canvas');
        canvas.width = this.canvas.width;
        canvas.height = this.canvas.height;
        return {
            canvas,
            ctx: canvas.getContext('2d'),
            dirty: true
        };
    }
    
    render() {
        // 只重绘脏层
        for (const layer of Object.values(this.layers)) {
            if (layer.dirty) {
                layer.render();
                layer.dirty = false;
            }
        }
        
        // 合成到主画布
        for (const layer of Object.values(this.layers)) {
            this.ctx.drawImage(layer.canvas, 0, 0);
        }
    }
}
```

**性能提升**: 15-30% FPS 提升

---

### 4. 批量渲染（Batch Rendering）

**目的**: 减少绘制调用次数。

**实现**:

```javascript
class BatchRenderer {
    constructor() {
        this.batches = new Map();
    }
    
    add(sprite, x, y, scale) {
        if (!this.batches.has(sprite)) {
            this.batches.set(sprite, []);
        }
        this.batches.get(sprite).push({ x, y, scale });
    }
    
    render(ctx) {
        for (const [sprite, instances] of this.batches) {
            for (const instance of instances) {
                ctx.drawImage(
                    sprite,
                    instance.x,
                    instance.y,
                    sprite.width * instance.scale,
                    sprite.height * instance.scale
                );
            }
        }
    }
    
    clear() {
        this.batches.clear();
    }
}
```

---

### 5. 自适应质量（Adaptive Quality）

**目的**: 根据硬件性能自动调整质量。

**实现**:

```javascript
class AdaptiveQuality {
    constructor(game) {
        this.game = game;
        this.qualityLevel = 1.0;
        this.targetFPS = 60;
        this.checkInterval = 1000;
        this.lastCheck = 0;
    }
    
    update(timestamp) {
        if (timestamp - this.lastCheck < this.checkInterval) return;
        
        const fps = this.game.performanceStats.fps;
        
        if (fps < this.targetFPS * 0.5) {
            this.qualityLevel = Math.max(0.3, this.qualityLevel - 0.1);
        } else if (fps > this.targetFPS * 0.9) {
            this.qualityLevel = Math.min(1.0, this.qualityLevel + 0.05);
        }
        
        this.applyQuality();
        this.lastCheck = timestamp;
    }
    
    applyQuality() {
        this.game.qualitySettings.particleReduction = this.qualityLevel;
        this.game.qualitySettings.effectsReduction = this.qualityLevel;
        this.game.qualitySettings.renderDistance = this.qualityLevel;
    }
}
```

---

### 6. 帧率管理（Frame Rate Management）

**目的**: 稳定帧率，避免卡顿。

**实现**:

```javascript
gameLoop(timestamp) {
    const deltaTime = timestamp - this.lastTime;
    
    // 跳过过长的帧（避免卡顿后的大跳跃）
    if (deltaTime > this.frameSkipThreshold) {
        this.lastTime = timestamp;
        requestAnimationFrame(this.gameLoop.bind(this));
        return;
    }
    
    // 更新游戏逻辑
    this.update(deltaTime / 1000);
    
    // 渲染
    this.render();
    
    this.lastTime = timestamp;
    requestAnimationFrame(this.gameLoop.bind(this));
}
```

---

### 性能指标

| 指标 | 优化前 | 优化后 | 提升 |
|------|--------|--------|------|
| 帧率 | 60 FPS | 144 FPS | +140% |
| 实体数 | 200 | 350+ | +75% |
| 内存 | 1.2GB | 834MB | -30% |
| 渲染效率 | 65% | 88.6% | +36% |

---

## 开发指南

### 环境搭建

#### 1. 克隆仓库

```bash
git clone https://github.com/BareTread/vampire-survivors-enhanced.git
cd vampire-survivors-enhanced
```

#### 2. 安装依赖

```bash
npm install
```

#### 3. 启动开发服务器

```bash
# 使用 Python
npm run serve

# 或使用 Node.js
npm run dev
```

#### 4. 访问游戏

打开浏览器访问 `http://localhost:8000`

---

### 开发流程

#### 1. 创建分支

```bash
git checkout -b feature/new-weapon
```

#### 2. 开发功能

- 编写代码
- 添加测试
- 更新文档

#### 3. 运行测试

```bash
npm test
```

#### 4. 代码检查

```bash
npm run lint
npm run format
```

#### 5. 提交代码

```bash
git add .
git commit -m "feat(weapon): 添加新武器"
git push origin feature/new-weapon
```

#### 6. 创建 Pull Request

在 GitHub 上创建 Pull Request，等待代码审查。

---

### 添加新武器

#### 1. 创建武器类

```javascript
// src/entities/weapons/NewWeapon.js
import { BaseWeapon } from './BaseWeapon.js';

export class NewWeapon extends BaseWeapon {
    constructor(game, player) {
        super(game, player, {
            name: '新武器',
            description: '这是一个新武器',
            damage: 10,
            cooldown: 1.0,
            range: 200
        });
    }
    
    fire() {
        // 实现武器逻辑
        const projectile = this.createProjectile({
            damage: this.currentStats.damage,
            speed: this.currentStats.speed
        });
        
        this.game.systems.projectile.add(projectile);
        this.cooldownTimer = this.currentStats.cooldown;
    }
}
```

#### 2. 注册武器

```javascript
// src/core/VampireSurvivorsGame.js
import { NewWeapon } from '../entities/weapons/NewWeapon.js';

// 在武器注册表中添加
this.weaponClasses.set('new_weapon', NewWeapon);
```

#### 3. 添加配置

```json
// configs/weapons.json
{
    "new_weapon": {
        "baseDamage": 10,
        "baseCooldown": 1.0,
        "baseRange": 200,
        "upgradeDamage": 3,
        "upgradeCooldown": -0.05,
        "maxLevel": 8
    }
}
```

#### 4. 添加测试

```javascript
// tests/new-weapon.test.js
describe('NewWeapon', () => {
    test('should fire correctly', () => {
        const weapon = new NewWeapon(mockGame, mockPlayer);
        weapon.fire();
        expect(weapon.cooldownTimer).toBe(1.0);
    });
});
```

---

### 添加新敌人

#### 1. 创建敌人类型

```javascript
// src/entities/enemies/NewEnemy.js
import { Enemy } from '../Enemy.js';

export class NewEnemy extends Enemy {
    constructor(game, x, y) {
        super(game, x, y, 'new_enemy');
        
        this.maxHealth = 100;
        this.health = 100;
        this.speed = 60;
        this.damage = 15;
    }
    
    updateAI(dt) {
        // 实现特殊 AI 行为
    }
}
```

#### 2. 注册敌人

```javascript
// src/systems/EnemySystem.js
import { NewEnemy } from '../entities/enemies/NewEnemy.js';

// 在敌人类型中添加
this.enemyTypes.new_enemy = {
    weight: 10,
    minWave: 5,
    class: NewEnemy
};
```

#### 3. 添加配置

```json
// configs/enemies.json
{
    "new_enemy": {
        "health": 100,
        "speed": 60,
        "damage": 15,
        "experience": 10,
        "color": "#FF00FF"
    }
}
```

---

### 调试技巧

#### 1. 使用控制台命令

```javascript
// 获取游戏状态
debugCommands.getGameState();

// 获取调试信息
debugCommands.getDebugInfo();

// 清理伪影
debugCommands.cleanupArtifacts();
```

#### 2. 使用性能仪表板

按 F2 键打开性能仪表板，查看：

- 帧率
- 实体数量
- 内存使用
- 绘制调用

#### 3. 使用调试覆盖层

按 F4 或 G 键打开调试覆盖层，查看：

- 碰撞盒
- 弹道轨迹
- AI 状态

#### 4. 使用浏览器开发者工具

- **Performance**: 分析性能瓶颈
- **Memory**: 检查内存泄漏
- **Console**: 查看日志和错误

---

### 常见问题

#### 1. 游戏无法加载

**解决方案**:
- 确保使用本地服务器（不能直接打开 HTML 文件）
- 检查浏览器控制台错误
- 清除浏览器缓存

#### 2. 帧率过低

**解决方案**:
- 降低质量设置
- 减少粒子数量
- 禁用屏幕震动
- 更新显卡驱动

#### 3. 音频无法播放

**解决方案**:
- 检查浏览器是否支持 Web Audio API
- 检查音频设置
- 刷新页面重新初始化音频上下文

#### 4. 存档丢失

**解决方案**:
- 检查 localStorage 是否被清除
- 使用云存储功能
- 导出存档文件

---

### 贡献指南

#### 代码规范

- 使用 ES6+ 语法
- 遵循 ESLint 规则
- 添加 JSDoc 注释
- 编写单元测试

#### 提交规范

```
<type>(<scope>): <subject>

<body>

<footer>
```

**类型**:
- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具

#### 审查流程

1. 创建 Pull Request
2. 等待代码审查
3. 根据反馈修改
4. 合并到主分支

---

## 附录

### A. 快捷键

| 按键 | 功能 |
|------|------|
| WASD / 方向键 | 移动玩家 |
| 鼠标 | 瞄准方向 |
| ESC | 暂停/恢复 |
| 1-5 | 选择升级选项 |
| F1 | 设置菜单 |
| F2 | 性能仪表板 |
| F4 / G | 调试覆盖层 |
| SHIFT | 手动瞄准 |

### B. 游戏状态

| 状态 | 说明 |
|------|------|
| menu | 主菜单 |
| characters | 角色选择 |
| upgrades | 升级界面 |
| challenges | 挑战界面 |
| statistics | 统计界面 |
| codex | 图鉴界面 |
| settings | 设置界面 |
| playing | 游戏中 |
| paused | 暂停 |
| levelUp | 升级选择 |
| gameOver | 游戏结束 |
| summary | 回合总结 |

### C. 组件类型

| 组件 | 说明 |
|------|------|
| transform | 位置和旋转 |
| health | 生命值 |
| collision | 碰撞盒 |
| weapon | 武器 |
| enemy | 敌人标记 |
| player | 玩家标记 |
| projectile | 弹道标记 |

### D. 资源链接

- **GitHub**: https://github.com/BareTread/vampire-survivors-enhanced
- **文档**: https://github.com/BareTread/vampire-survivors-enhanced/wiki
- **问题反馈**: https://github.com/BareTread/vampire-survivors-enhanced/issues

---

## 版本历史

### v1.0.0 (当前版本)

- 完整的 ECS 架构
- 11 种武器系统
- 10 种敌人类型
- 成就系统
- 排行榜系统
- 自适应音乐系统
- 程序化音效系统
- 性能优化（144 FPS）

---

## 致谢

感谢所有贡献者和玩家的支持！

---

**文档版本**: 1.0.0  
**最后更新**: 2026-03-17  
**作者**: Game Development Team
