'use client';

import { Badge } from '@/lib/types';

interface ProfileBadgeProps {
  badge: Badge;
  variant?: 'icon-only' | 'withLabel';
}

export function ProfileBadge({ badge, variant = 'icon-only' }: ProfileBadgeProps) {
  if (variant === 'icon-only') {
    return (
      <div
        className="w-12 h-12 rounded-full bg-accent bg-opacity-20 flex items-center justify-center text-2xl border-2 border-accent"
        title={badge.name}
      >
        {badge.iconUrl}
      </div>
    );
  }

  return (
    <div className="glass-card p-4 text-center">
      <div className="w-16 h-16 rounded-full bg-accent bg-opacity-20 flex items-center justify-center text-3xl border-2 border-accent mx-auto mb-2">
        {badge.iconUrl}
      </div>
      <h4 className="font-semibold text-text-primary mb-1">{badge.name}</h4>
      <p className="text-xs text-text-secondary">{badge.description}</p>
    </div>
  );
}
