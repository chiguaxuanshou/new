/**
 * LeaderboardSystem - Manages player leaderboard data
 * Stores and retrieves player scores (survival time and kill count)
 * Data is persisted in localStorage
 */

export class LeaderboardSystem {
    constructor() {
        this.storageKey = 'vampire-survivors-leaderboard';
        this.maxEntries = 50; // Keep top 50 entries
        this.entries = this.load();
    }

    /**
     * Load leaderboard data from localStorage
     */
    load() {
        try {
            const data = localStorage.getItem(this.storageKey);
            if (data) {
                return JSON.parse(data);
            }
        } catch (error) {
            console.error('Failed to load leaderboard:', error);
        }
        return [];
    }

    /**
     * Save leaderboard data to localStorage
     */
    save() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.entries));
        } catch (error) {
            console.error('Failed to save leaderboard:', error);
        }
    }

    /**
     * Add a new entry to the leaderboard
     * @param {string} playerName - Name of the player
     * @param {number} survivalTime - Survival time in seconds
     * @param {number} killCount - Number of kills
     * @param {number} waveReached - Wave number reached
     */
    addEntry(playerName, survivalTime, killCount, waveReached) {
        const playerNameNormalized = playerName || 'Anonymous';
        const newEntry = {
            playerName: playerNameNormalized,
            survivalTime: Math.floor(survivalTime),
            killCount: Math.floor(killCount),
            waveReached: Math.floor(waveReached),
            date: Date.now()
        };

        // Check if player already has an entry
        const existingIndex = this.entries.findIndex(e => e.playerName === playerNameNormalized);
        
        if (existingIndex !== -1) {
            const existing = this.entries[existingIndex];
            // Keep the better record: wave first, then kills, then time
            const isNewBetter = newEntry.waveReached > existing.waveReached ||
                (newEntry.waveReached === existing.waveReached && newEntry.killCount > existing.killCount) ||
                (newEntry.waveReached === existing.waveReached && newEntry.killCount === existing.killCount && newEntry.survivalTime > existing.survivalTime);
            
            if (isNewBetter) {
                this.entries[existingIndex] = newEntry;
            }
        } else {
            this.entries.push(newEntry);
        }

        // Sort by wave reached (descending), then by kill count (descending), then by survival time
        this.entries.sort((a, b) => {
            if (b.waveReached !== a.waveReached) {
                return b.waveReached - a.waveReached;
            }
            if (b.killCount !== a.killCount) {
                return b.killCount - a.killCount;
            }
            return b.survivalTime - a.survivalTime;
        });

        // Keep only top entries
        if (this.entries.length > this.maxEntries) {
            this.entries = this.entries.slice(0, this.maxEntries);
        }

        this.save();
    }

    /**
     * Get top N entries
     * @param {number} count - Number of entries to retrieve
     * @returns {Array} Top leaderboard entries
     */
    getTopEntries(count = 10) {
        return this.entries.slice(0, count);
    }

    /**
     * Get all entries
     * @returns {Array} All leaderboard entries
     */
    getAllEntries() {
        return this.entries;
    }

    /**
     * Clear all leaderboard data
     */
    clear() {
        this.entries = [];
        this.save();
    }

    /**
     * Format time in seconds to MM:SS format
     * @param {number} seconds - Time in seconds
     * @returns {string} Formatted time string
     */
    static formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    /**
     * Format large numbers with K/M suffix
     * @param {number} num - Number to format
     * @returns {string} Formatted number string
     */
    static formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }
}
