'use client';

import { useState, useEffect } from 'react';
import { MapPin, Filter, Search } from 'lucide-react';
import { ItemCard } from '@/components/ItemCard';
import { MapView } from '@/components/MapView';
import { BottomNav } from '@/components/BottomNav';
import { LostItem } from '@/lib/types';
import { CATEGORIES } from '@/lib/constants';

// Mock data for demonstration
const mockItems: LostItem[] = [
  {
    id: '1',
    posterId: 'user1',
    title: 'iPhone 15 Pro',
    description: 'Black iPhone 15 Pro with cracked screen protector. Last seen at Starbucks on Main St.',
    photoUrl: '',
    category: 'phone',
    lastSeenLocation: {
      lat: 37.7749,
      lng: -122.4194,
      address: 'Starbucks, 123 Main St',
    },
    rewardAmount: 2000,
    status: 'active',
    postedAt: new Date(Date.now() - 3600000),
    expiresAt: new Date(Date.now() + 30 * 24 * 3600000),
    geofenceRadius: 2,
    distance: 500,
  },
  {
    id: '2',
    posterId: 'user2',
    title: 'Brown Leather Wallet',
    description: 'Contains ID and credit cards. Sentimental value - gift from my father.',
    photoUrl: '',
    category: 'wallet',
    lastSeenLocation: {
      lat: 37.7849,
      lng: -122.4094,
      address: 'Central Park',
    },
    rewardAmount: 5000,
    status: 'active',
    postedAt: new Date(Date.now() - 7200000),
    expiresAt: new Date(Date.now() + 30 * 24 * 3600000),
    geofenceRadius: 2,
    distance: 1200,
  },
  {
    id: '3',
    posterId: 'user3',
    title: 'Car Keys with Blue Keychain',
    description: 'Toyota keys with blue rubber keychain. Lost near gym.',
    photoUrl: '',
    category: 'keys',
    lastSeenLocation: {
      lat: 37.7649,
      lng: -122.4294,
      address: '24 Hour Fitness',
    },
    rewardAmount: 1000,
    status: 'active',
    postedAt: new Date(Date.now() - 1800000),
    expiresAt: new Date(Date.now() + 30 * 24 * 3600000),
    geofenceRadius: 2,
    distance: 800,
  },
];

export default function HomePage() {
  const [items, setItems] = useState<LostItem[]>(mockItems);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    // Request location permission
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error('Location permission denied:', error);
        }
      );
    }
  }, []);

  const filteredItems = items.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-text-primary">FoundIt</h1>
            <button
              onClick={() => setViewMode(viewMode === 'list' ? 'map' : 'list')}
              className="flex items-center gap-2 px-4 py-2 bg-surface-glass rounded-lg border border-border hover:bg-opacity-80 transition-all duration-200"
            >
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{viewMode === 'list' ? 'Map' : 'List'}</span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search lost items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                selectedCategory === 'all'
                  ? 'bg-accent text-white'
                  : 'bg-surface text-text-secondary hover:bg-opacity-80'
              }`}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  selectedCategory === cat.value
                    ? 'bg-accent text-white'
                    : 'bg-surface text-text-secondary hover:bg-opacity-80'
                }`}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {viewMode === 'map' ? (
          <MapView
            lat={userLocation?.lat || 37.7749}
            lng={userLocation?.lng || -122.4194}
            items={filteredItems.map((item) => ({
              id: item.id,
              lat: item.lastSeenLocation.lat,
              lng: item.lastSeenLocation.lng,
              title: item.title,
            }))}
            className="h-[calc(100vh-280px)]"
          />
        ) : (
          <div className="space-y-4">
            {/* Stats Banner */}
            <div className="glass-card p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Nearby Lost Items</p>
                  <p className="text-2xl font-bold text-text-primary">{filteredItems.length}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-text-secondary">Total Rewards</p>
                  <p className="text-2xl font-bold text-accent">
                    ${(filteredItems.reduce((sum, item) => sum + item.rewardAmount, 0) / 100).toFixed(0)}
                  </p>
                </div>
              </div>
            </div>

            {/* Items List */}
            {filteredItems.length === 0 ? (
              <div className="glass-card p-8 text-center">
                <p className="text-text-secondary">No items found matching your criteria</p>
              </div>
            ) : (
              filteredItems.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))
            )}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
