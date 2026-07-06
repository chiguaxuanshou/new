import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 读取配置文件
const enemiesConfig = JSON.parse(fs.readFileSync(path.join(__dirname, 'configs/enemies.json'), 'utf-8'));
const weaponsConfig = JSON.parse(fs.readFileSync(path.join(__dirname, 'configs/weapons.json'), 'utf-8'));

// 生成 HTML 格式的 Word 文档
function generateWordDoc() {
    const html = `
<html xmlns:o='urn:schemas-microsoft-com:office:office'
      xmlns:w='urn:schemas-microsoft-com:office:word'
      xmlns='http://www.w3.org/TR/REC-html40'>
<head>
    <meta charset='utf-8'>
    <title>吸血鬼幸存者 - 游戏数据文档</title>
    <style>
        body {
            font-family: 'Microsoft YaHei', SimSun, Arial, sans-serif;
            font-size: 12pt;
            line-height: 1.6;
            margin: 40px;
        }
        h1 {
            font-size: 24pt;
            color: #8B0000;
            text-align: center;
            border-bottom: 3px solid #8B0000;
            padding-bottom: 10px;
            margin-bottom: 30px;
        }
        h2 {
            font-size: 18pt;
            color: #2C3E50;
            border-left: 5px solid #8B0000;
            padding-left: 15px;
            margin-top: 40px;
            margin-bottom: 20px;
        }
        h3 {
            font-size: 14pt;
            color: #34495E;
            margin-top: 25px;
            margin-bottom: 15px;
        }
        table {
            border-collapse: collapse;
            width: 100%;
            margin: 20px 0;
            font-size: 10pt;
        }
        th {
            background-color: #8B0000;
            color: white;
            padding: 12px 8px;
            text-align: center;
            border: 1px solid #660000;
        }
        td {
            padding: 10px 8px;
            border: 1px solid #ddd;
            text-align: center;
        }
        tr:nth-child(even) {
            background-color: #f9f9f9;
        }
        tr:hover {
            background-color: #f0f0f0;
        }
        .color-box {
            display: inline-block;
            width: 20px;
            height: 20px;
            border: 1px solid #333;
            vertical-align: middle;
            margin-right: 5px;
        }
        .section {
            page-break-before: always;
        }
        .info-box {
            background-color: #f0f8ff;
            border-left: 4px solid #4a90e2;
            padding: 15px;
            margin: 20px 0;
        }
        .warning-box {
            background-color: #fff8e1;
            border-left: 4px solid #ffa000;
            padding: 15px;
            margin: 20px 0;
        }
    </style>
</head>
<body>

<h1>吸血鬼幸存者 - 游戏数据文档</h1>

<div class="info-box">
    <strong>文档说明：</strong>本文档包含游戏中所有怪物、武器和技能（被动道具）的详细数据。
</div>

<div class="section">
    <h2>一、怪物数据</h2>

    <h3>1.1 基础怪物类型</h3>
    <table>
        <tr>
            <th>怪物类型</th>
            <th>生命值</th>
            <th>移动速度</th>
            <th>伤害</th>
            <th>体积</th>
            <th>经验奖励</th>
            <th>攻击范围</th>
            <th>攻击冷却</th>
            <th>颜色</th>
        </tr>
        ${Object.entries(enemiesConfig.enemyTypes).map(([key, enemy]) => `
        <tr>
            <td><strong>${key}</strong></td>
            <td>${enemy.maxHealth}</td>
            <td>${enemy.speed}</td>
            <td>${enemy.damage}</td>
            <td>${enemy.size}</td>
            <td>${enemy.expReward}</td>
            <td>${enemy.attackRange}</td>
            <td>${enemy.attackCooldown}s</td>
            <td><span class="color-box" style="background-color: ${enemy.color}"></span>${enemy.color}</td>
        </tr>
        `).join('')}
    </table>

    <h3>1.2 怪物变种</h3>
    <table>
        <tr>
            <th>变种名称</th>
            <th>前缀</th>
            <th>生命倍数</th>
            <th>伤害倍数</th>
            <th>速度倍数</th>
            <th>经验倍数</th>
            <th>特殊属性</th>
            <th>颜色</th>
        </tr>
        ${Object.entries(enemiesConfig.variants).map(([key, variant]) => `
        <tr>
            <td><strong>${key}</strong></td>
            <td>${variant.namePrefix || '-'}</td>
            <td>${variant.healthMultiplier || '1.0'}</td>
            <td>${variant.damageMultiplier || '1.0'}</td>
            <td>${variant.speedMultiplier || '1.0'}</td>
            <td>${variant.expMultiplier || '1.0'}</td>
            <td>${getSpecialAttributes(variant)}</td>
            <td><span class="color-box" style="background-color: ${variant.color}"></span>${variant.color}</td>
        </tr>
        `).join('')}
    </table>

    <div class="info-box">
        <strong>变种说明：</strong><br>
        • <strong>精英（Champion）</strong>：生命和伤害提升，经验奖励增加<br>
        • <strong>迅捷（Swift）</strong>：移动速度大幅提升，生命略降<br>
        • <strong>暗影（Shadow）</strong>：速度和伤害有特殊调整，体积缩小<br>
        • <strong>烈焰（Burning）</strong>：速度和伤害提升<br>
        • <strong>重甲（Armored）</strong>：生命大幅提升，速度降低<br>
        • <strong>水晶（Crystal）</strong>：生命提升，速度降低，经验奖励高<br>
        • <strong>爆裂（Volatile）</strong>：伤害和生命提升<br>
        • <strong>寒冰（Arctic）</strong>：攻击范围和伤害提升，攻击速度降低<br>
        • <strong>剧毒（Toxic）</strong>：伤害降低，攻击速度提升
    </div>

    <h3>1.3 生成设置</h3>
    <table>
        <tr>
            <th>参数</th>
            <th>数值</th>
            <th>说明</th>
        </tr>
        <tr>
            <td>变种出现概率</td>
            <td>${enemiesConfig.spawnSettings.variantChance * 100}%</td>
            <td>怪物生成时成为变种的概率</td>
        </tr>
        <tr>
            <td>生成时间</td>
            <td>${enemiesConfig.spawnSettings.spawnTime}s</td>
            <td>单个怪物的生成动画时间</td>
        </tr>
        <tr>
            <td>最大速度倍数</td>
            <td>${enemiesConfig.spawnSettings.maxVelocityMultiplier}x</td>
            <td>怪物最大移动速度限制</td>
        </tr>
        <tr>
            <td>分离半径</td>
            <td>${enemiesConfig.spawnSettings.separationRadius}</td>
            <td>怪物之间的最小间距</td>
        </tr>
        <tr>
            <td>分离强度</td>
            <td>${enemiesConfig.spawnSettings.separationStrength}</td>
            <td>怪物互相排斥的力度</td>
        </tr>
        <tr>
            <td>普通击退力度</td>
            <td>${enemiesConfig.spawnSettings.knockbackStrength.normal}</td>
            <td>普通攻击的击退效果</td>
        </tr>
        <tr>
            <td>暴击击退力度</td>
            <td>${enemiesConfig.spawnSettings.knockbackStrength.critical}</td>
            <td>暴击攻击的击退效果</td>
        </tr>
    </table>

    <h3>1.4 难度缩放设置</h3>
    <table>
        <tr>
            <th>参数</th>
            <th>数值</th>
            <th>说明</th>
        </tr>
        <tr>
            <td>时间缩放间隔</td>
            <td>${enemiesConfig.scalingSettings.timeScalingInterval}s</td>
            <td>每隔多少秒增加难度</td>
        </tr>
        <tr>
            <td>时间缩放量</td>
            <td>${enemiesConfig.scalingSettings.timeScalingAmount * 100}%</td>
            <td>每次增加的难度百分比</td>
        </tr>
        <tr>
            <td>最大时间倍数</td>
            <td>${enemiesConfig.scalingSettings.maxTimeMultiplier}x</td>
            <td>难度倍数上限</td>
        </tr>
        <tr>
            <td>基础倍数</td>
            <td>${enemiesConfig.scalingSettings.baseMultiplier}x</td>
            <td>初始难度倍数</td>
        </tr>
    </table>
</div>

<div class="section">
    <h2>二、武器数据</h2>

    <h3>2.1 武器类型</h3>
    <table>
        <tr>
            <th>武器名称</th>
            <th>描述</th>
            <th>基础伤害</th>
            <th>冷却时间</th>
            <th>射程</th>
            <th>弹道速度</th>
            <th>最大等级</th>
            <th>特殊属性</th>
            <th>颜色</th>
        </tr>
        ${Object.entries(weaponsConfig.weaponTypes).map(([key, weapon]) => `
        <tr>
            <td><strong>${weapon.name}</strong></td>
            <td style="text-align: left;">${weapon.description}</td>
            <td>${weapon.baseDamage}</td>
            <td>${weapon.cooldown}s</td>
            <td>${weapon.range}</td>
            <td>${weapon.projectileSpeed || '-'}</td>
            <td>${weapon.maxLevel}</td>
            <td>${getWeaponSpecialAttributes(weapon)}</td>
            <td><span class="color-box" style="background-color: ${weapon.color}"></span>${weapon.color}</td>
        </tr>
        `).join('')}
    </table>

    <div class="info-box">
        <strong>武器说明：</strong><br>
        • <strong>Magic Missile（魔法飞弹）</strong>：自动追踪敌人，无法穿透<br>
        • <strong>Whip（鞭子）</strong>：近战武器，范围伤害，可穿透敌人，有击退效果<br>
        • <strong>Throwing Knife（飞刀）</strong>：快速弹道，可穿透3个敌人
    </div>

    <h3>2.2 升级进度</h3>
    <table>
        <tr>
            <th>属性</th>
            <th>每级提升</th>
            <th>说明</th>
        </tr>
        <tr>
            <td>伤害提升</td>
            <td>${weaponsConfig.upgradeProgression.damageIncrease * 100}%</td>
            <td>每升一级增加的伤害百分比</td>
        </tr>
        <tr>
            <td>冷却缩减</td>
            <td>${weaponsConfig.upgradeProgression.cooldownReduction * 100}%</td>
            <td>每升一级减少的冷却时间百分比</td>
        </tr>
        <tr>
            <td>射程提升</td>
            <td>${weaponsConfig.upgradeProgression.rangeIncrease * 100}%</td>
            <td>每升一级增加的射程百分比</td>
        </tr>
        <tr>
            <td>范围提升</td>
            <td>${weaponsConfig.upgradeProgression.areaIncrease * 100}%</td>
            <td>每升一级增加的范围百分比</td>
        </tr>
        <tr>
            <td>穿透提升</td>
            <td>+${weaponsConfig.upgradeProgression.pierceIncrease}</td>
            <td>每升一级增加的穿透数</td>
        </tr>
    </table>

    <h3>2.3 弹道设置</h3>
    <table>
        <tr>
            <th>参数</th>
            <th>数值</th>
            <th>说明</th>
        </tr>
        <tr>
            <td>生命周期</td>
            <td>${weaponsConfig.projectileSettings.lifetime}s</td>
            <td>弹道存在的最长时间</td>
        </tr>
        <tr>
            <td>淡出时间</td>
            <td>${weaponsConfig.projectileSettings.fadeTime}s</td>
            <td>弹道消失前的淡出动画时间</td>
        </tr>
        <tr>
            <td>尾迹长度</td>
            <td>${weaponsConfig.projectileSettings.trailLength}</td>
            <td>弹道尾迹的粒子数量</td>
        </tr>
        <tr>
            <td>碰撞半径</td>
            <td>${weaponsConfig.projectileSettings.collisionRadius}</td>
            <td>弹道判定碰撞的范围</td>
        </tr>
        <tr>
            <td>追踪强度</td>
            <td>${weaponsConfig.projectileSettings.homingStrength}</td>
            <td>追踪型弹道的转向力度</td>
        </tr>
        <tr>
            <td>最大转向速率</td>
            <td>${weaponsConfig.projectileSettings.maxTurnRate}</td>
            <td>追踪弹道的最大转向速度</td>
        </tr>
    </table>

    <h3>2.4 特效设置</h3>
    <table>
        <tr>
            <th>参数</th>
            <th>数值</th>
            <th>说明</th>
        </tr>
        <tr>
            <td>枪口闪光持续时间</td>
            <td>${weaponsConfig.effectSettings.muzzleFlashDuration}s</td>
            <td>武器开火时的闪光效果时长</td>
        </tr>
        <tr>
            <td>命中特效持续时间</td>
            <td>${weaponsConfig.effectSettings.hitEffectDuration}s</td>
            <td>弹道命中敌人时的特效时长</td>
        </tr>
        <tr>
            <td>暴击特效缩放</td>
            <td>${weaponsConfig.effectSettings.criticalEffectScale}x</td>
            <td>暴击时特效的放大倍数</td>
        </tr>
        <tr>
            <td>屏幕震动强度</td>
            <td>${weaponsConfig.effectSettings.screenShakeIntensity}</td>
            <td>攻击时的屏幕震动幅度</td>
        </tr>
    </table>
</div>

<div class="section">
    <h2>三、技能（被动道具）数据</h2>

    <div class="warning-box">
        <strong>说明：</strong>当前配置文件中未定义被动道具（技能）数据。被动道具通常包括：<br>
        • <strong>属性提升类</strong>：增加伤害、速度、生命值等<br>
        • <strong>特殊效果类</strong>：磁铁、护盾、经验加成等<br>
        • <strong>武器增强类</strong>：增加弹道数、减少冷却等<br>
        <br>
        如需添加被动道具数据，请在 <code>configs/skills.json</code> 或 <code>configs/passive-items.json</code> 中配置。
    </div>

    <h3>3.1 常见被动道具类型（参考）</h3>
    <table>
        <tr>
            <th>道具名称</th>
            <th>效果</th>
            <th>最大等级</th>
            <th>每级提升</th>
        </tr>
        <tr>
            <td>力量提升（Power Up）</td>
            <td>增加伤害</td>
            <td>5</td>
            <td>+10% 伤害</td>
        </tr>
        <tr>
            <td>速度提升（Speed Up）</td>
            <td>增加移动速度</td>
            <td>5</td>
            <td>+10% 速度</td>
        </tr>
        <tr>
            <td>生命提升（Health Up）</td>
            <td>增加最大生命值</td>
            <td>5</td>
            <td>+20% 生命</td>
        </tr>
        <tr>
            <td>磁铁（Magnet）</td>
            <td>增加经验拾取范围</td>
            <td>5</td>
            <td>+25% 范围</td>
        </tr>
        <tr>
            <td>冷却缩减（Cooldown Down）</td>
            <td>减少武器冷却时间</td>
            <td>5</td>
            <td>-8% 冷却</td>
        </tr>
        <tr>
            <td>范围提升（Area Up）</td>
            <td>增加武器攻击范围</td>
            <td>5</td>
            <td>+15% 范围</td>
        </tr>
        <tr>
            <td>弹道增加（Projectile Up）</td>
            <td>增加武器弹道数量</td>
            <td>3</td>
            <td>+1 弹道</td>
        </tr>
        <tr>
            <td>穿透提升（Pierce Up）</td>
            <td>增加弹道穿透数</td>
            <td>3</td>
            <td>+1 穿透</td>
        </tr>
    </table>
</div>

<div class="section">
    <h2>四、游戏平衡性说明</h2>

    <h3>4.1 难度曲线</h3>
    <div class="info-box">
        • <strong>前期（0-5分钟）</strong>：怪物较弱，玩家快速升级<br>
        • <strong>中期（5-15分钟）</strong>：怪物变种开始出现，难度逐步提升<br>
        • <strong>后期（15分钟+）</strong>：高难度变种频繁出现，需要合理搭配武器和被动道具
    </div>

    <h3>4.2 推荐策略</h3>
    <div class="info-box">
        • <strong>武器搭配</strong>：建议同时持有 3-4 种不同类型的武器（远程、近战、范围、追踪）<br>
        • <strong>被动道具优先级</strong>：磁铁 > 冷却缩减 > 伤害提升 > 速度提升<br>
        • <strong>走位技巧</strong>：保持移动，避免被怪物包围，利用地形优势
    </div>
</div>

<div class="section">
    <h2>五、附录</h2>

    <h3>5.1 颜色代码参考</h3>
    <table>
        <tr>
            <th>颜色名称</th>
            <th>颜色代码</th>
            <th>预览</th>
        </tr>
        <tr>
            <td>红色</td>
            <td>#FF0000</td>
            <td><span class="color-box" style="background-color: #FF0000"></span></td>
        </tr>
        <tr>
            <td>绿色</td>
            <td>#00FF00</td>
            <td><span class="color-box" style="background-color: #00FF00"></span></td>
        </tr>
        <tr>
            <td>蓝色</td>
            <td>#0000FF</td>
            <td><span class="color-box" style="background-color: #0000FF"></span></td>
        </tr>
        <tr>
            <td>金色</td>
            <td>#FFD700</td>
            <td><span class="color-box" style="background-color: #FFD700"></span></td>
        </tr>
        <tr>
            <td>紫色</td>
            <td>#800080</td>
            <td><span class="color-box" style="background-color: #800080"></span></td>
        </tr>
        <tr>
            <td>橙色</td>
            <td>#FF4500</td>
            <td><span class="color-box" style="background-color: #FF4500"></span></td>
        </tr>
    </table>

    <h3>5.2 文档版本</h3>
    <div class="info-box">
        <strong>文档版本：</strong>1.0<br>
        <strong>生成日期：</strong>${new Date().toLocaleDateString('zh-CN')}<br>
        <strong>数据来源：</strong>configs/enemies.json, configs/weapons.json
    </div>
</div>

</body>
</html>
    `;

    return html;
}

// 辅助函数：获取变种特殊属性
function getSpecialAttributes(variant) {
    const attrs = [];
    if (variant.sizeMultiplier && variant.sizeMultiplier !== 1.0) {
        attrs.push(`体积 x${variant.sizeMultiplier}`);
    }
    if (variant.attackRangeMultiplier && variant.attackRangeMultiplier !== 1.0) {
        attrs.push(`攻击范围 x${variant.attackRangeMultiplier}`);
    }
    if (variant.attackCooldownMultiplier && variant.attackCooldownMultiplier !== 1.0) {
        attrs.push(`攻击冷却 x${variant.attackCooldownMultiplier}`);
    }
    return attrs.length > 0 ? attrs.join(', ') : '-';
}

// 辅助函数：获取武器特殊属性
function getWeaponSpecialAttributes(weapon) {
    const attrs = [];
    if (weapon.pierce) {
        attrs.push(`穿透: ${weapon.pierceCount || 1}`);
    }
    if (weapon.homing) {
        attrs.push('自动追踪');
    }
    if (weapon.knockback) {
        attrs.push(`击退: ${weapon.knockback}`);
    }
    if (weapon.areaSize) {
        attrs.push(`范围: ${weapon.areaSize}`);
    }
    return attrs.length > 0 ? attrs.join(', ') : '-';
}

// 生成并保存文档
const wordDoc = generateWordDoc();
const outputPath = path.join(__dirname, '吸血鬼幸存者-游戏数据文档.doc');
fs.writeFileSync(outputPath, wordDoc, 'utf-8');

console.log('✓ Word 文档已生成：' + outputPath);
console.log('✓ 可以用 Microsoft Word 或 WPS 打开');
