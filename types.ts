// Fix: Import React to use React.ComponentType
import React from 'react';

export enum GameMode {
  Dashboard = 'DASHBOARD',
  Reflex = 'REFLEX',
  Cerebral = 'CEREBRAL',
  Hybrid = 'HYBRID',
  Focus = 'FOCUS',
}

export enum Screen {
  Dashboard = 'DASHBOARD',
  Profile = 'PROFILE',
  Store = 'STORE',
  Settings = 'SETTINGS',
  Rankings = 'RANKINGS',
  Friends = 'FRIENDS',
}

export interface PerformanceRecord {
  game: GameMode;
  score: number;
  timestamp: number;
  details?: {
    level?: number;
    accuracy?: number;
    reactionTime?: number;
  };
}

export interface Achievement {
    id: string;
    title: string;
    description: string;
    unlocked: boolean;
    unlockRecord?: PerformanceRecord;
}

export interface UserProfile {
  userId: string;
  nickname: string;
  level: number;
  neuralPoints: number;
  neuroCoins: number; // Premium currency
  scores: Record<string, number>;
  avatarColor: string;
  performanceHistory: PerformanceRecord[];
  achievements: Record<string, Achievement>;
  inventory: string[]; // Array of purchased item IDs
  premiumExpirationTimestamp?: number;
  friends: string[];
}

export interface ReflexGameResult {
    score: number;
    accuracy: number;
    avgReactionTime: number;
}

export interface CerebralGameResult {
    score: number;
    highestLevel: number;
    timeElapsed: number;
}

export interface HybridGameResult {
    score: number;
    level: number;
    timeElapsed: number;
}

export interface FocusGameResult {
    score: number; // Represents time in seconds
}

// --- Store Types ---

export enum Rarity {
    Common = 'Comum',
    Rare = 'Raro',
    Epic = 'Épico',
    Legendary = 'Lendário',
}

export enum ItemCategory {
    Frames = 'Molduras',
    Avatars = 'Avatares',
    Symbols = 'Símbolos',
    Effects = 'Efeitos',
    Boosters = 'Boosters',
    Account = 'Conta',
}

export type CurrencyType = 'points' | 'coins';

export interface StoreItem {
    id: string;
    name: string;
    category: ItemCategory;
    rarity: Rarity;
    description: string;
    price: number;
    currency: CurrencyType;
    icon: React.ComponentType<any>;
}

export interface CurrencyPack {
    id: string;
    amount: number;
    price: string;
    bonus?: string;
}

// --- Ranking Types ---
export interface RankEntry {
  rank?: number;
  nickname: string;
  level: number;
  scores: Record<string, number>;
  isUser?: boolean;
}