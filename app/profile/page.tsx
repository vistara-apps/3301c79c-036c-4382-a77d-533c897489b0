'use client';

import { useState } from 'react';
import { ArrowLeft, Award, TrendingUp, Package } from 'lucide-react';
import Link from 'next/link';
import { BottomNav } from '@/components/BottomNav';
import { ProfileBadge } from '@/components/ProfileBadge';
import { BADGES } from '@/lib/constants';

export default function ProfilePage() {
  const [user] = useState({
    username: 'alice.eth',
    avatarUrl: '',
    reputationScore: 320,
    itemsFound: 12,
    itemsLost: 3,
    badges: [BADGES[0], BADGES[2]],
  });

  const leaderboard = [
    { rank: 1, username: 'alice.eth', score: 520, isCurrentUser: false },
    { rank: 2, username: 'bob.eth', score: 480, isCurrentUser: false },
    { rank: 3, username: 'You', score: 320, isCurrentUser: true },
    { rank: 4, username: 'charlie.eth', score: 280, isCurrentUser: false },
    { rank: 5, username: 'dave.eth', score: 240, isCurrentUser: false },
  ];

  return (
    <div className="min-h-screen bg-bg pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-text-secondary hover:text-text-primary">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <h1 className="text-xl font-semibold text-text-primary">Profile</h1>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* User Info */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-accent bg-opacity-20 flex items-center justify-center text-3xl border-2 border-accent">
              👤
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-text-primary">{user.username}</h2>
              <p className="text-sm text-text-secondary">Member since Jan 2024</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendingUp className="w-4 h-4 text-accent" />
                <span className="text-2xl font-bold text-text-primary">{user.reputationScore}</span>
              </div>
              <p className="text-xs text-text-secondary">Reputation</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Award className="w-4 h-4 text-success" />
                <span className="text-2xl font-bold text-text-primary">{user.itemsFound}</span>
              </div>
              <p className="text-xs text-text-secondary">Items Found</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Package className="w-4 h-4 text-warning" />
                <span className="text-2xl font-bold text-text-primary">{user.itemsLost}</span>
              </div>
              <p className="text-xs text-text-secondary">Items Lost</p>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Earned Badges</h3>
          <div className="grid grid-cols-2 gap-4">
            {user.badges.map((badge) => (
              <ProfileBadge key={badge.id} badge={badge} variant="withLabel" />
            ))}
          </div>
          <div className="mt-4 text-center">
            <p className="text-sm text-text-secondary">
              {BADGES.length - user.badges.length} more badges to unlock
            </p>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Neighborhood Leaderboard</h3>
          <div className="space-y-3">
            {leaderboard.map((entry) => (
              <div
                key={entry.rank}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  entry.isCurrentUser
                    ? 'bg-accent bg-opacity-20 border border-accent'
                    : 'bg-surface'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      entry.rank === 1
                        ? 'bg-yellow-500 text-black'
                        : entry.rank === 2
                        ? 'bg-gray-400 text-black'
                        : entry.rank === 3
                        ? 'bg-orange-600 text-white'
                        : 'bg-surface text-text-secondary'
                    }`}
                  >
                    {entry.rank}
                  </div>
                  <span className="font-medium text-text-primary">{entry.username}</span>
                </div>
                <span className="text-accent font-semibold">{entry.score} pts</span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button className="btn-secondary w-full">Edit Profile</button>
          <button className="btn-secondary w-full">Settings</button>
          <button className="btn-secondary w-full text-danger">Sign Out</button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
