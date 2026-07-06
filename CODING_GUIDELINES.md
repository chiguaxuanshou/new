# 编码规范指南

## 代码风格

### JavaScript 规范

**使用 ES6+ 特性：**
```javascript
// ✅ 推荐
const player = { name: 'Hero', level: 1 };
const { name, level } = player; // 解构赋值

// ❌ 避免
var player = { name: 'Hero', level: 1 };
var name = player.name;
```

**类定义：**
```javascript
// ✅ 推荐
export class Player {
    constructor(game, x, y) {
        this.game = game;
        this.x = x;
        this.y = y;
    }
    
    update(dt) {
        // 实现逻辑
    }
}

// ❌ 避免
function Player(game, x, y) {
    this.game = game;
    this.x = x;
    this.y = y;
}
Player.prototype.update = function(dt) {
    // 实现逻辑
};
```

### 命名规范

**变量和函数：**
```javascript
// 驼峰命名法
let playerHealth = 100;
let enemyCount = 0;

function calculateDamage(attacker, defender) {
    // ...
}

// 常量使用大写
const MAX_HEALTH = 500;
const GRAVITY = 9.8;
```

**类名：**
```javascript
// 帕斯卡命名法
class VampireSurvivorsGame { }
class EnemySystem { }
class MagicMissile { }
```

**私有成员：**
```javascript
class Player {
    constructor() {
        this._privateVar = 'private'; // 下划线前缀表示私有
        this.__internal = 'internal'; // 双下划线表示内部使用
    }
}
```

### 注释规范

**文件头注释：**
```javascript
/**
 * 玩家实体类
 * 
 * 负责管理玩家的状态、输入和渲染
 * 
 * @author Game Dev Team
 * @version 1.0.0
 */
```

**函数注释：**
```javascript
/**
 * 计算伤害值
 * 
 * @param {Object} attacker - 攻击者实体
 * @param {Object} defender - 防御者实体
 * @param {number} baseDamage - 基础伤害值
 * @returns {number} 最终伤害值
 */
function calculateDamage(attacker, defender, baseDamage) {
    // ...
}
```

**行内注释：**
```javascript
// 更新冷却时间
this.cooldownTimer -= dt;

// 检查是否可以开火
if (this.ready && this.shouldFire()) {
    this.fire();
}
```

### 代码组织

**导入顺序：**
```javascript
// 1. 核心模块
import { World } from './core/ECS.js';
import { Camera } from './core/Camera.js';

// 2. 系统模块
import { EnemySystem } from './systems/EnemySystem.js';
import { WeaponSystem } from './systems/WeaponSystem.js';

// 3. 实体模块
import { Player } from './entities/Player.js';
import { Enemy } from './entities/Enemy.js';

// 4. 工具模块
import { MathUtils } from './utils/MathUtils.js';
```

**类成员顺序：**
```javascript
class Player {
    // 1. 静态属性
    static MAX_HEALTH = 500;
    
    // 2. 构造函数
    constructor(game, x, y) {
        // 公共属性
        this.health = 100;
        
        // 私有属性
        this._internal = null;
    }
    
    // 3. 公共方法
    update(dt) { }
    render(ctx) { }
    
    // 4. 私有方法
    _calculateMovement() { }
    _handleInput() { }
    
    // 5. Getter/Setter
    get isAlive() { return this.health > 0; }
    set health(value) { this._health = value; }
}
```

### 错误处理

**使用 try-catch：**
```javascript
try {
    const result = riskyOperation();
    return result;
} catch (error) {
    console.error('操作失败:', error);
    // 提供降级方案
    return defaultValue;
}
```

**自定义错误：**
```javascript
class GameError extends Error {
    constructor(message, code) {
        super(message);
        this.name = 'GameError';
        this.code = code;
    }
}

throw new GameError('无效的实体类型', 'INVALID_ENTITY');
```

### 性能优化

**避免内存分配：**
```javascript
// ✅ 推荐：复用对象
const tempVec = { x: 0, y: 0 };

function calculateDistance(a, b) {
    tempVec.x = b.x - a.x;
    tempVec.y = b.y - a.y;
    return Math.sqrt(tempVec.x * tempVec.x + tempVec.y * tempVec.y);
}

// ❌ 避免：每次创建新对象
function calculateDistance(a, b) {
    const vec = { x: b.x - a.x, y: b.y - a.y }; // 每次调用都分配内存
    return Math.sqrt(vec.x * vec.x + vec.y * vec.y);
}
```

**使用对象池：**
```javascript
class ProjectilePool {
    constructor() {
        this.pool = [];
        this.active = [];
    }
    
    get() {
        let projectile = this.pool.pop();
        if (!projectile) {
            projectile = new Projectile();
        }
        this.active.push(projectile);
        return projectile;
    }
    
    release(projectile) {
        const index = this.active.indexOf(projectile);
        if (index > -1) {
            this.active.splice(index, 1);
            this.pool.push(projectile);
        }
    }
}
```

### 测试规范

**单元测试：**
```javascript
describe('Player', () => {
    let player;
    
    beforeEach(() => {
        player = new Player(mockGame, 0, 0);
    });
    
    test('should initialize with correct health', () => {
        expect(player.health).toBe(100);
    });
    
    test('should take damage correctly', () => {
        player.takeDamage(30);
        expect(player.health).toBe(70);
    });
    
    test('should not go below zero health', () => {
        player.takeDamage(150);
        expect(player.health).toBe(0);
    });
});
```

**集成测试：**
```javascript
describe('Game Loop', () => {
    test('should update all systems', () => {
        const game = new VampireSurvivorsGame(canvas, config);
        game.start();
        
        // 模拟一帧
        game.update(0.016);
        
        expect(game.systems.enemy.updateCalled).toBe(true);
        expect(game.systems.projectile.updateCalled).toBe(true);
    });
});
```

### Git 提交规范

**提交消息格式：**
```
<type>(<scope>): <subject>

<body>

<footer>
```

**类型（type）：**
- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式（不影响功能）
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建过程或辅助工具变动

**示例：**
```bash
feat(weapon): 添加闪电链武器

- 实现闪电链的连锁机制
- 添加视觉效果
- 配置平衡性参数

Closes #123
```

```bash
fix(enemy): 修复敌人穿墙问题

使用碰撞检测替代简单的距离检查

Fixes #456
```

### 代码审查清单

**提交前检查：**

- [ ] 代码通过所有测试
- [ ] 没有 ESLint 警告
- [ ] 代码已格式化（Prettier）
- [ ] 添加了必要的注释
- [ ] 更新了相关文档
- [ ] 没有硬编码的魔法数字
- [ ] 错误处理完善
- [ ] 性能影响已评估

**审查重点：**

1. **逻辑正确性**
   - 边界条件处理
   - 空值检查
   - 异常处理

2. **性能影响**
   - 内存分配
   - 循环效率
   - 碰撞检测

3. **可维护性**
   - 代码清晰度
   - 命名规范
   - 注释质量

4. **测试覆盖**
   - 单元测试
   - 集成测试
   - 边界测试

---

## 最佳实践

### 1. 使用常量替代魔法数字

```javascript
// ❌ 避免
if (distance < 50) { }
for (let i = 0; i < 10; i++) { }

// ✅ 推荐
const PICKUP_RANGE = 50;
const MAX_PARTICLES = 10;

if (distance < PICKUP_RANGE) { }
for (let i = 0; i < MAX_PARTICLES; i++) { }
```

### 2. 使用配置驱动

```javascript
// ❌ 避免：硬编码
class Enemy {
    constructor() {
        this.health = 100;
        this.speed = 50;
    }
}

// ✅ 推荐：配置驱动
class Enemy {
    constructor(config) {
        this.health = config.health || 100;
        this.speed = config.speed || 50;
    }
}
```

### 3. 优先使用组合而非继承

```javascript
// ❌ 避免：深层继承
class FlyingShootingEnemy extends ShootingEnemy extends Enemy { }

// ✅ 推荐：组合模式
class Enemy {
    constructor() {
        this.components = {
            health: new HealthComponent(),
            movement: new MovementComponent(),
            weapon: new WeaponComponent()
        };
    }
}
```

### 4. 使用事件系统解耦

```javascript
// ❌ 避免：直接调用
class Player {
    onDeath() {
        this.game.showGameOver();
        this.game.audio.playDeathSound();
        this.game.particle.createExplosion();
    }
}

// ✅ 推荐：事件驱动
class Player {
    onDeath() {
        this.game.events.emit('playerDeath', { player: this });
    }
}

// 各系统监听事件
game.events.on('playerDeath', () => game.showGameOver());
game.events.on('playerDeath', () => game.audio.playDeathSound());
game.events.on('playerDeath', () => game.particle.createExplosion());
```

### 5. 使用 deltaTime 确保帧率无关

```javascript
// ❌ 避免：帧率依赖
update() {
    this.x += this.speed; // 每帧移动固定距离
}

// ✅ 推荐：帧率无关
update(dt) {
    this.x += this.speed * dt; // 每秒移动固定距离
}
```

---

## 工具配置

### ESLint 配置

```json
{
    "extends": ["standard"],
    "plugins": ["import", "n", "promise"],
    "rules": {
        "indent": ["error", 4],
        "quotes": ["error", "single"],
        "semi": ["error", "always"],
        "no-unused-vars": "warn",
        "no-console": "off"
    }
}
```

### Prettier 配置

```json
{
    "semi": true,
    "trailingComma": "es5",
    "singleQuote": true,
    "printWidth": 100,
    "tabWidth": 4,
    "arrowParens": "always"
}
```

### VS Code 设置

```json
{
    "editor.formatOnSave": true,
    "editor.codeActionsOnSave": {
        "source.fixAll.eslint": true
    },
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "files.eol": "\n"
}
```

---

遵循这些规范可以确保代码质量、可维护性和团队协作效率。
