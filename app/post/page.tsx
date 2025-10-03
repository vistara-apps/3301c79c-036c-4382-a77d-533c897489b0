'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Upload, MapPin, DollarSign } from 'lucide-react';
import Link from 'next/link';
import { CATEGORIES, LISTING_FEES } from '@/lib/constants';

export default function PostPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'phone' as const,
    rewardAmount: 1000,
    location: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // In production, this would:
    // 1. Upload photo to storage
    // 2. Create LostItem in database
    // 3. Trigger geofenced notifications
    // 4. Process listing fee payment via MiniKit.wallet.sendTransaction()

    setIsSubmitting(false);
    router.push('/');
  };

  const listingFee = LISTING_FEES[formData.category];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-text-secondary hover:text-text-primary">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <h1 className="text-xl font-semibold text-text-primary">Post Lost Item</h1>
          </div>
        </div>
      </header>

      {/* Form */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Photo Upload */}
          <div className="glass-card p-6">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Item Photo
            </label>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-accent transition-all duration-200 cursor-pointer">
              <Upload className="w-12 h-12 text-text-secondary mx-auto mb-2" />
              <p className="text-sm text-text-secondary">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-text-secondary mt-1">
                PNG, JPG up to 10MB
              </p>
            </div>
          </div>

          {/* Title */}
          <div className="glass-card p-6">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Item Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., iPhone 15 Pro"
              className="input-field"
              required
            />
          </div>

          {/* Description */}
          <div className="glass-card p-6">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe your item and where you last saw it..."
              className="input-field min-h-[120px] resize-none"
              required
            />
          </div>

          {/* Category */}
          <div className="glass-card p-6">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Category
            </label>
            <div className="grid grid-cols-3 gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, category: cat.value })}
                  className={`p-4 rounded-lg border transition-all duration-200 ${
                    formData.category === cat.value
                      ? 'border-accent bg-accent bg-opacity-20'
                      : 'border-border bg-surface hover:bg-opacity-80'
                  }`}
                >
                  <div className="text-3xl mb-2">{cat.icon}</div>
                  <div className="text-sm font-medium">{cat.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="glass-card p-6">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Last Seen Location
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g., Starbucks on Main St"
                className="input-field pl-10"
                required
              />
            </div>
            <button
              type="button"
              className="mt-2 text-sm text-accent hover:text-accent-hover"
            >
              Use current location
            </button>
          </div>

          {/* Reward Amount */}
          <div className="glass-card p-6">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Finder Reward (Optional)
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
              <input
                type="number"
                value={formData.rewardAmount / 100}
                onChange={(e) =>
                  setFormData({ ...formData, rewardAmount: Number(e.target.value) * 100 })
                }
                placeholder="0"
                className="input-field pl-10"
                min="0"
                max="500"
              />
            </div>
            <div className="mt-4">
              <input
                type="range"
                value={formData.rewardAmount / 100}
                onChange={(e) =>
                  setFormData({ ...formData, rewardAmount: Number(e.target.value) * 100 })
                }
                min="0"
                max="50"
                className="w-full"
              />
              <div className="flex justify-between text-xs text-text-secondary mt-1">
                <span>$0</span>
                <span>$50</span>
              </div>
            </div>
          </div>

          {/* Fee Summary */}
          <div className="glass-card p-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Listing Fee</span>
                <span className="text-text-primary">${listingFee}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Finder Reward</span>
                <span className="text-text-primary">${formData.rewardAmount / 100}</span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between font-semibold">
                <span className="text-text-primary">Total</span>
                <span className="text-accent">${listingFee + formData.rewardAmount / 100}</span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Posting...' : 'Post Lost Item'}
          </button>

          <p className="text-xs text-text-secondary text-center">
            By posting, you agree to our terms. Funds will be held in escrow until item is returned.
          </p>
        </form>
      </main>
    </div>
  );
}
