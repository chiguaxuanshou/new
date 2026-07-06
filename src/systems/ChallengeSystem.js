/**
 * ChallengeSystem — Daily Challenge mode with special rules.
 *
 * Unlocked after playing at least 1 game (totalRuns >= 1).
 * Daily Challenge rules:
 *   - Only spawns basic and fast enemies
 *   - Max 100 enemies on screen
 *   - Game lasts 60 seconds
 *   - Experience rewards are doubled (2x)
 *   - Gold rewards are halved (0.5x)
 *
 * Mode state is tracked via:
 *   game.systems.challenge.isDailyChallengeActive → boolean
 *   game.systems.challenge.getExperienceMultiplier() → number (2.0 in daily, 1.0 normal)
 *   game.systems.challenge.getGoldMultiplier() → number (0.5 in daily, 1.0 normal)
 */
export class ChallengeSystem {
    constructor(game) {
        this.game = game;

        /** Whether daily challenge mode is currently active */
        this.dailyChallengeActive = false;

        /** Daily challenge duration in seconds */
        this.dailyChallengeDuration = 60;

        /** Max enemies in daily challenge */
        this.dailyChallengeMaxEnemies = 100;

        // Legacy modifier support (kept for compatibility)
        this.pendingModifiers = new Set();
        this.activeModifiers = new Set();
        this.maxActive = 3;

        // ── Modifier catalogue ───────────────────────────────────────────
        this.modifiers = [
            {
                id:          'glass_cannon',
                name:        '玻璃大炮',
                icon:        '💀',
                color:       '#FF4444',
                goldBonus:   0.50,  // +50% gold
                description: '玩家生命值减半',
                apply:       (player) => {
                    player.maxHealth = Math.ceil(player.maxHealth * 0.5);
                    player.health    = player.maxHealth;
                }
            },
            {
                id:          'swarm',
                name:        '蜂拥而至',
                icon:        '🐾',
                color:       '#FF8800',
                goldBonus:   0.30,
                description: '敌人生成率×2',
                apply:       () => {
                    if (this.game.systems.enemy)
                        this.game.systems.enemy.spawnRateMultiplier = 2.0;
                }
            },
            {
                id:          'no_heals',
                name:        '禁止治疗',
                icon:        '🚫',
                color:       '#FF6644',
                goldBonus:   0.40,
                description: '升级不再恢复满血',
                apply:       () => { /* read via hasModifier in selectLevelUpOption */ }
            },
            {
                id:          'speed_demon',
                name:        '速度狂魔',
                icon:        '⚡',
                color:       '#FFDD00',
                goldBonus:   0.25,
                description: '所有敌人移速提升30%',
                apply:       () => {
                    if (this.game.systems.enemy)
                        this.game.systems.enemy.enemySpeedMultiplier = 1.30;
                }
            },
            {
                id:          'famine',
                name:        '饥荒',
                icon:        '💀',
                color:       '#AA8833',
                goldBonus:   0.35,
                description: '经验宝石价值减半',
                apply:       () => { /* read via hasModifier in ExperienceSystem */ }
            },
            {
                id:          'iron_will',
                name:        '钢铁意志',
                icon:        '🛡️',
                color:       '#8888AA',
                goldBonus:   0.60,
                description: '无法拾取被动道具',
                apply:       () => { /* read via hasModifier in generateLevelUpOptions */ }
            }
        ];
    }

    // ── Public API ──────────────────────────────────────────────────────

    /** Is this modifier active in the current run? */
    hasModifier(id) {
        return this.activeModifiers.has(id);
    }

    /** Gold multiplier for the current run (1.0 = no bonus, 0.5 in daily challenge). */
    getGoldMultiplier() {
        if (this.dailyChallengeActive) {
            return 0.5; // Halved gold in daily challenge
        }
        let bonus = 0;
        for (const id of this.activeModifiers) {
            const mod = this.modifiers.find(m => m.id === id);
            if (mod) bonus += mod.goldBonus;
        }
        return 1 + bonus;
    }

    /** Experience multiplier for the current run (2.0 in daily challenge, 1.0 normal). */
    getExperienceMultiplier() {
        if (this.dailyChallengeActive) {
            return 2.0; // Doubled experience in daily challenge
        }
        return 1.0;
    }

    /** Check whether the daily challenge is unlocked (played at least 1 game). */
    isUnlocked() {
        const r = this.game.systems.persistence?.data?.records;
        return r ? r.totalRuns >= 1 : false;
    }

    /** Start daily challenge mode */
    startDailyChallenge() {
        // 强制重置所有状态，确保时间从60秒开始
        this.dailyChallengeActive = false;
        this.dailyChallengeTimer = 0;
        this._pendingLevelUps = 0;
        
        // 清理玩家升级队列
        if (this.game.player) {
            this.game.player.levelUpQueue = [];
        }
        
        // 设置每日挑战状态
        this.dailyChallengeActive = true;
        this.dailyChallengeTimer = this.dailyChallengeDuration;
        
        // Configure enemy system for daily challenge
        if (this.game.systems.enemy) {
            this.game.systems.enemy.dailyChallengeMode = true;
            this.game.systems.enemy.maxActiveEnemies = this.dailyChallengeMaxEnemies;
        }
        
        // Give player 10 upgrade points at start
        if (this.game.player) {
            const player = this.game.player;
            const startLevel = player.level; // 记录起始等级（应该是1）
            
            // 直接提升10级
            for (let i = 0; i < 10; i++) {
                player.level++;
                player.experienceToNext = Math.floor(100 * Math.pow(1.12, player.level - 1));
                // 每次升级恢复部分生命
                player.heal(Math.max(12, Math.floor(player.maxHealth * 0.35)));
            }
            
            // 初始化升级队列，使用正确的等级范围
            player.levelUpQueue = [];
            for (let i = 0; i < 10; i++) {
                player.levelUpQueue.push({
                    level: startLevel + i + 1,
                    oldLevel: startLevel + i
                });
            }
            
            // 标记需要在下一帧触发升级UI
            this._pendingLevelUps = 10;
        }
    }

    /** Update daily challenge timer */
    update(dt) {
        // 处理待处理的升级（延迟到游戏开始后触发）
        if (this._pendingLevelUps && this._pendingLevelUps > 0 && this.game.player) {
            const player = this.game.player;
            if (player.levelUpQueue && player.levelUpQueue.length > 0 && !this.game.levelUpActive) {
                player.processNextLevelUp();
                this._pendingLevelUps--;
            }
        }
        
        if (this.dailyChallengeActive && this.dailyChallengeTimer > 0) {
            this.dailyChallengeTimer -= dt;
            
            // End daily challenge when time runs out
            if (this.dailyChallengeTimer <= 0) {
                this.endDailyChallenge();
            }
        }
    }

    /** End daily challenge mode */
    endDailyChallenge() {
        this.dailyChallengeActive = false;
        this.dailyChallengeTimer = 0;
        
        // Reset enemy system
        if (this.game.systems.enemy) {
            this.game.systems.enemy.dailyChallengeMode = false;
            this.game.systems.enemy.maxActiveEnemies = 200; // Reset to normal
        }
        
        // Trigger game over immediately
        this.game.gameOver();
    }

    /** Check if daily challenge is active */
    isDailyChallengeActive() {
        return this.dailyChallengeActive;
    }

    /** Get remaining time in daily challenge */
    getDailyChallengeTimeRemaining() {
        return Math.max(0, this.dailyChallengeTimer || 0);
    }

    /** Toggle a pending modifier (for the next run) - legacy support */
    togglePending(id) {
        if (this.pendingModifiers.has(id)) {
            this.pendingModifiers.delete(id);
        } else if (this.pendingModifiers.size < this.maxActive) {
            this.pendingModifiers.add(id);
        }
    }

    /** Called from VampireSurvivorsGame.startGame() — activates pending modifiers. */
    applyToRun(player) {
        this.activeModifiers = new Set(this.pendingModifiers);
        for (const id of this.activeModifiers) {
            const mod = this.modifiers.find(m => m.id === id);
            if (mod && typeof mod.apply === 'function') mod.apply(player);
        }
    }

    /** Called from startGame() reset — clear per-run multipliers set by apply(). */
    resetRunState() {
        // Reset any system-level multipliers injected by apply()
        if (this.game.systems.enemy) {
            this.game.systems.enemy.spawnRateMultiplier  = 1.0;
            this.game.systems.enemy.enemySpeedMultiplier = 1.0;
        }
    }

    reset() {
        this.activeModifiers = new Set();
        this.dailyChallengeActive = false;
        this.dailyChallengeTimer = 0;
        this._pendingLevelUps = 0;
        this.resetRunState();
    }
}
