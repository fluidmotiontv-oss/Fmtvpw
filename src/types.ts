export interface BroadcastFeed {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  thumbnail: string;
  isLive: boolean;
  tag: string;
  temporalDegree: string;
  duration: string;
  viewers: number;
}

export interface TelemetryData {
  meshGateway: string;
  tideLevel: string;
  tideDirection: 'Rising' | 'Falling' | 'High Slack';
  waterTemp: string;
  windSpeed: string;
  viewerCount: number;
  shavings: number;
  signalStrength: number;
}

export interface CommunityStory {
  id: string;
  title: string;
  author: string;
  category: string;
  content: string;
  timestamp: string;
  votes: number;
}

export interface DriveAuditedMedia {
  id: string;
  name: string;
  mimeType: string;
  size: string;
  category: string;
  isBest: boolean;
  modifiedTime: string;
  driveUrl: string;
  whatItFound: string;
  whatItWillMake: string;
  targetCodec: string;
  targetEstSize: string;
  suggestedLength: string;
  lengthNotes: string;
  audioGrade: 'Good' | 'Usable' | 'Bad';
  audioInfo: string;
  status: 'Verified' | 'Needs Metadata';
  batchStatus: 'Ready' | 'Queued' | 'Transcoding' | 'WritingToDisc' | 'Complete';
  progress: number;
  externalDiscTarget: string;
  syncedToSchedule: boolean;
}
