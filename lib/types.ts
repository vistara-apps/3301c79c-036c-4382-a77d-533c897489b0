export interface User {
  fid: string;
  walletAddress: string;
  username: string;
  avatarUrl?: string;
  reputationScore: number;
  badges: Badge[];
  itemsFound: number;
  itemsLost: number;
  joinedAt: Date;
  lastActiveLocation?: {
    lat: number;
    lng: number;
  };
}

export interface LostItem {
  id: string;
  posterId: string;
  title: string;
  description: string;
  photoUrl: string;
  category: 'phone' | 'wallet' | 'keys' | 'jewelry' | 'pet' | 'other';
  lastSeenLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  rewardAmount: number;
  status: 'active' | 'found' | 'expired' | 'cancelled';
  postedAt: Date;
  expiresAt: Date;
  geofenceRadius: number;
  distance?: number;
}

export interface FoundReport {
  id: string;
  lostItemId: string;
  finderId: string;
  foundLocation: {
    lat: number;
    lng: number;
  };
  proofPhotoUrl?: string;
  message: string;
  status: 'pending' | 'confirmed' | 'rejected' | 'completed';
  reportedAt: Date;
  confirmedAt?: Date;
  escrowTxHash?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  iconUrl: string;
  requirement: string;
  geofence?: {
    lat: number;
    lng: number;
    radius: number;
  };
}

export interface Notification {
  id: string;
  userId: string;
  type: 'nearbyLostItem' | 'itemFound' | 'rewardPaid' | 'badgeEarned';
  lostItemId?: string;
  message: string;
  read: boolean;
  createdAt: Date;
}
