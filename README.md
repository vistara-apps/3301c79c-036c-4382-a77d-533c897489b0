# FoundIt - Base Mini App

Turn lost items into found treasures — powered by community alerts and instant rewards.

## Features

- 📍 **Lost Item Broadcast**: Post lost items with photos, location, and rewards
- 🔔 **Finder Alerts**: Get notified when items are lost nearby
- 🏆 **Reputation System**: Earn badges and climb leaderboards
- 💰 **Escrow Payments**: Secure reward payments via Base blockchain
- 💬 **In-App Chat**: Coordinate safe handoffs between finders and losers
- 🗺️ **Interactive Maps**: Visualize lost items on a map

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (via OnchainKit)
- **Styling**: Tailwind CSS
- **Authentication**: Farcaster (via MiniKit)
- **Payments**: Base Smart Wallet

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key to `.env.local`

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── page.tsx              # Feed of nearby lost items
├── post/page.tsx         # Create lost item post
├── item/[id]/page.tsx    # Item details
├── profile/page.tsx      # User profile & badges
├── chat/page.tsx         # Messages
components/
├── ItemCard.tsx          # Lost item card
├── MapView.tsx           # Interactive map
├── RewardBadge.tsx       # Reward display
├── StatusPill.tsx        # Status indicator
├── ProfileBadge.tsx      # Badge display
├── BottomNav.tsx         # Navigation
lib/
├── types.ts              # TypeScript types
├── constants.ts          # App constants
├── utils.ts              # Utility functions
```

## Key Features Implementation

### Geolocation & Notifications
- Browser Geolocation API for user location
- Geofenced alerts (2-mile radius)
- Push notifications for nearby lost items

### Reward System
- Escrow smart contract on Base
- Instant payouts on confirmation
- Platform fee (15%) on successful returns

### Gamification
- Reputation points for returns
- Neighborhood-specific badges
- Weekly leaderboards

### Social Integration
- Farcaster frames for viral sharing
- One-tap posting from social feed
- Auto-shoutouts for successful returns

## Production Considerations

1. **Maps**: Integrate Mapbox or Google Maps API
2. **Image Upload**: Set up Cloudinary or IPFS storage
3. **Database**: Add PostgreSQL or Supabase
4. **Smart Contracts**: Deploy escrow contract on Base
5. **Notifications**: Implement push notification service
6. **Authentication**: Complete MiniKit integration

## License

MIT
