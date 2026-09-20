import { BroadcastFeed, CommunityStory } from './types';

export const INITIAL_BROADCASTS: BroadcastFeed[] = [
  {
    id: 'b-1',
    title: 'The River Blessing Ceremony',
    subtitle: 'Karakia with Waikato-Tainui kaumatua',
    category: 'Sacred Cycle',
    description: 'Karakia with Waikato-Tainui kaumatua at the Maunsell river mouth. Commemorating the 1840 Treaty signing history and honoring the river currents.',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1024',
    isLive: true,
    tag: 'Sacred Cycle',
    temporalDegree: '09°',
    duration: '45m',
    viewers: 1204,
  },
  {
    id: 'b-2',
    title: 'Fishing NZ: Port Waikato Bar',
    subtitle: 'Kahawai off Sunset Beach regatta',
    category: 'Coastal Life',
    description: 'High tide fishing action at the Port Waikato bar. Anglers targeting Kahawai and Kingfish as ocean meets river.',
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1024',
    isLive: false,
    tag: 'Active Tide',
    temporalDegree: '11°',
    duration: '32m',
    viewers: 856,
  },
  {
    id: 'b-3',
    title: 'Skeletons in Our Closet: Samson Shipwreck',
    subtitle: '1915 Paddle Steamer Expedition',
    category: 'History',
    description: 'Underwater and low-tide drone survey of the SS Samson remains submerged in the river mouth sands.',
    thumbnail: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=1024',
    isLive: false,
    tag: 'Archive',
    temporalDegree: '14°',
    duration: '58m',
    viewers: 642,
  },
  {
    id: 'b-4',
    title: 'Evening Sunset Karakia & Soundscape',
    subtitle: 'Apex Window High Priority Sync',
    category: 'Sacred Cycle',
    description: 'Ambient audio capture of ocean surf meeting river flow at golden hour with traditional flute soundscape.',
    thumbnail: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1024',
    isLive: false,
    tag: 'Apex Stream',
    temporalDegree: '22°',
    duration: '60m',
    viewers: 1420,
  },
  {
    id: 'b-5',
    title: 'Camp Life Archives: 1928 Memories',
    subtitle: 'Dormitory & Community Hall Stories',
    category: 'Oral History',
    description: 'Archival audio and film reels preserving memories of early Port Waikato summer camps and river trade.',
    thumbnail: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1024',
    isLive: false,
    tag: 'Documentary',
    temporalDegree: '02°',
    duration: '40m',
    viewers: 410,
  }
];

export const INITIAL_STORIES: CommunityStory[] = [
  {
    id: 's-1',
    title: 'Whitebaiting Season Outlook',
    author: 'Tane Miller',
    category: 'River mouth Tactics',
    content: 'The water clarity near Maunsell point is prime this tide cycle. Scoop nets set near current breaks.',
    timestamp: '10 mins ago',
    votes: 34,
  },
  {
    id: 's-2',
    title: 'Sandbar Shift Warning',
    author: 'Coast Guard Unit D9',
    category: 'Safety',
    content: 'Recent high swells have altered the main channel entry. Craft drawing >1.5m should exercise caution at low slack.',
    timestamp: '1 hour ago',
    votes: 89,
  },
  {
    id: 's-3',
    title: 'Native Tree Planting Drive',
    author: 'Spargo Care Group',
    category: 'Ecology',
    content: 'Over 200 native flax and harakeke plants established along the dune buffer zone this weekend.',
    timestamp: '3 hours ago',
    votes: 56,
  }
];

export const NEWS_TICKER_ITEMS = [
  'NEWS: Surf Report 3-4ft glassy offshore wind',
  'BULLETIN: Community Hall Karakia meeting at 08° Apex',
  'FISHING: Snapper running deep near the outer bar',
  'SATELLITE: D9-X92 Gateway operating at 98% efficiency',
  'TIDE: High Slack expected at 14:35 (+1.4M)'
];
