'use client';

import { DollarSign } from 'lucide-react';
import { formatReward } from '@/lib/utils';

interface RewardBadgeProps {
  amount: number;
  size?: 'small' | 'large';
}

export function RewardBadge({ amount, size = 'small' }: RewardBadgeProps) {
  if (size === 'small') {
    return (
      <div className="inline-flex items-center gap-1 bg-accent bg-opacity-20 text-accent px-2 py-1 rounded-full text-xs font-semibold">
        <DollarSign className="w-3 h-3" />
        {formatReward(amount)}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 bg-accent bg-opacity-20 text-accent px-4 py-2 rounded-lg text-base font-semibold">
      <DollarSign className="w-5 h-5" />
      <div>
        <div className="text-2xl font-bold">{formatReward(amount)}</div>
        <div className="text-xs opacity-80">Reward</div>
      </div>
    </div>
  );
}
