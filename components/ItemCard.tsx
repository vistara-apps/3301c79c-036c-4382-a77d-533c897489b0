'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Clock } from 'lucide-react';
import { LostItem } from '@/lib/types';
import { formatDistance, formatTimeAgo, formatReward, getCategoryIcon } from '@/lib/utils';

interface ItemCardProps {
  item: LostItem;
}

export function ItemCard({ item }: ItemCardProps) {
  return (
    <Link href={`/item/${item.id}`}>
      <div className="glass-card p-4 hover:bg-opacity-20 transition-all duration-200 cursor-pointer">
        <div className="flex gap-4">
          {/* Item Photo */}
          <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-surface">
            {item.photoUrl ? (
              <Image
                src={item.photoUrl}
                alt={item.title}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-4xl">
                {getCategoryIcon(item.category)}
              </div>
            )}
          </div>

          {/* Item Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-text-primary truncate">
                {item.title}
              </h3>
              <span className={`status-pill ${
                item.status === 'active' ? 'status-active' :
                item.status === 'found' ? 'status-found' :
                'status-expired'
              }`}>
                {item.status}
              </span>
            </div>

            <p className="text-sm text-text-secondary line-clamp-2 mb-3">
              {item.description}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-text-secondary">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{item.distance ? formatDistance(item.distance) : 'Unknown'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{formatTimeAgo(item.postedAt)}</span>
                </div>
              </div>

              {/* Reward Badge */}
              {item.rewardAmount > 0 && (
                <div className="bg-accent bg-opacity-20 text-accent px-3 py-1 rounded-full text-sm font-semibold">
                  {formatReward(item.rewardAmount)} reward
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
