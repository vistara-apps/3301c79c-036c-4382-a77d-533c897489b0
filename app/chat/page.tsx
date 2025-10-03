'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { BottomNav } from '@/components/BottomNav';

export default function ChatPage() {
  const conversations = [
    {
      id: '1',
      itemTitle: 'iPhone 15 Pro',
      otherUser: 'bob.eth',
      lastMessage: 'I found your phone! Can we meet at Starbucks?',
      timestamp: '2m ago',
      unread: true,
    },
    {
      id: '2',
      itemTitle: 'Brown Leather Wallet',
      otherUser: 'charlie.eth',
      lastMessage: 'Thanks for returning it!',
      timestamp: '1h ago',
      unread: false,
    },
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
            <h1 className="text-xl font-semibold text-text-primary">Messages</h1>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        {conversations.length === 0 ? (
          <div className="glass-card p-8 text-center">
            <p className="text-text-secondary">No messages yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {conversations.map((conv) => (
              <Link key={conv.id} href={`/chat/${conv.id}`}>
                <div className="glass-card p-4 hover:bg-opacity-20 transition-all duration-200 cursor-pointer">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-text-primary">{conv.itemTitle}</h3>
                      <p className="text-sm text-text-secondary">with {conv.otherUser}</p>
                    </div>
                    <span className="text-xs text-text-secondary">{conv.timestamp}</span>
                  </div>
                  <p className={`text-sm ${conv.unread ? 'text-text-primary font-medium' : 'text-text-secondary'}`}>
                    {conv.lastMessage}
                  </p>
                  {conv.unread && (
                    <div className="mt-2">
                      <span className="inline-block w-2 h-2 rounded-full bg-accent"></span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
