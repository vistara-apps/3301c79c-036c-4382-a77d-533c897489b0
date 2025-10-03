'use client';

import { useState } from 'react';
import { ArrowLeft, MapPin, Clock, MessageSquare, Flag } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { MapView } from '@/components/MapView';
import { RewardBadge } from '@/components/RewardBadge';
import { StatusPill } from '@/components/StatusPill';
import { formatTimeAgo, getCategoryIcon } from '@/lib/utils';

export default function ItemDetailPage() {
  const params = useParams();
  const [showReportModal, setShowReportModal] = useState(false);

  // Mock item data
  const item = {
    id: params.id,
    title: 'iPhone 15 Pro',
    description: 'Black iPhone 15 Pro with cracked screen protector. Last seen at Starbucks on Main St. Has a distinctive blue case with my initials "JD" on the back.',
    photoUrl: '',
    category: 'phone',
    lastSeenLocation: {
      lat: 37.7749,
      lng: -122.4194,
      address: 'Starbucks, 123 Main St, San Francisco, CA',
    },
    rewardAmount: 2000,
    status: 'active' as const,
    postedAt: new Date(Date.now() - 3600000),
    poster: {
      username: 'john.eth',
      reputationScore: 150,
    },
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-text-secondary hover:text-text-primary">
                <ArrowLeft className="w-6 h-6" />
              </Link>
              <h1 className="text-xl font-semibold text-text-primary">Item Details</h1>
            </div>
            <button
              onClick={() => setShowReportModal(true)}
              className="text-text-secondary hover:text-danger"
            >
              <Flag className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Item Photo */}
        <div className="glass-card p-6">
          <div className="relative w-full h-64 rounded-lg overflow-hidden bg-surface flex items-center justify-center text-6xl mb-4">
            {getCategoryIcon(item.category)}
          </div>
          <div className="flex items-center justify-between">
            <StatusPill status={item.status} />
            <RewardBadge amount={item.rewardAmount} size="large" />
          </div>
        </div>

        {/* Item Info */}
        <div className="glass-card p-6">
          <h2 className="text-2xl font-bold text-text-primary mb-2">{item.title}</h2>
          <div className="flex items-center gap-4 text-sm text-text-secondary mb-4">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{formatTimeAgo(item.postedAt)}</span>
            </div>
            <div className="flex items-center gap-1">
              <span>Posted by {item.poster.username}</span>
              <span className="text-accent">({item.poster.reputationScore} pts)</span>
            </div>
          </div>
          <p className="text-text-primary leading-relaxed">{item.description}</p>
        </div>

        {/* Location */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-accent" />
            <h3 className="text-lg font-semibold text-text-primary">Last Seen Location</h3>
          </div>
          <p className="text-sm text-text-secondary mb-4">{item.lastSeenLocation.address}</p>
          <MapView
            lat={item.lastSeenLocation.lat}
            lng={item.lastSeenLocation.lng}
            className="h-48"
          />
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button className="btn-primary w-full flex items-center justify-center gap-2">
            <MessageSquare className="w-5 h-5" />
            I Found This Item
          </button>
          <button className="btn-secondary w-full">Share with Friends</button>
        </div>

        {/* Safety Tips */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-3">Safety Tips</h3>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-accent">•</span>
              <span>Meet in a public place like a coffee shop or police station</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent">•</span>
              <span>Verify item details before confirming the return</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent">•</span>
              <span>Reward is held in escrow until you confirm receipt</span>
            </li>
          </ul>
        </div>
      </main>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="glass-card p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Report Item</h3>
            <p className="text-sm text-text-secondary mb-4">
              Why are you reporting this item?
            </p>
            <div className="space-y-2 mb-6">
              {['Spam', 'Inappropriate content', 'Scam', 'Other'].map((reason) => (
                <button
                  key={reason}
                  className="w-full text-left px-4 py-3 bg-surface rounded-lg hover:bg-opacity-80 transition-all duration-200"
                >
                  {reason}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowReportModal(false)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button className="btn-primary flex-1">Submit Report</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
