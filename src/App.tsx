import React, { useState } from 'react';
import { INITIAL_BROADCASTS, INITIAL_STORIES } from './data';
import { BroadcastFeed, CommunityStory } from './types';
import { Header } from './components/Header';
import { MainBroadcast } from './components/MainBroadcast';
import { TelemetryPanel } from './components/TelemetryPanel';
import { SchedulePanel } from './components/SchedulePanel';
import { CategoryCards } from './components/CategoryCards';
import { FooterTicker } from './components/FooterTicker';
import {
  SubmitStoryModal,
  StageSwitcherModal,
  ScheduleManifestModal,
} from './components/Modals';
import { CategoryDetailModal } from './components/CategoryDetailModal';
import { YouTubeScraperModal } from './components/YouTubeScraperModal';
import { DriveAuditModal } from './components/DriveAuditModal';

export default function App() {
  const [broadcasts, setBroadcasts] = useState<BroadcastFeed[]>(INITIAL_BROADCASTS);
  const [currentFeed, setCurrentFeed] = useState<BroadcastFeed>(INITIAL_BROADCASTS[0]);
  const [stories, setStories] = useState<CommunityStory[]>(INITIAL_STORIES);

  // Modals state
  const [isSubmitStoryOpen, setIsSubmitStoryOpen] = useState(false);
  const [isStageSwitcherOpen, setIsStageSwitcherOpen] = useState(false);
  const [isScheduleManifestOpen, setIsScheduleManifestOpen] = useState(false);
  const [isYouTubeScraperOpen, setIsYouTubeScraperOpen] = useState(false);
  const [isDriveAuditOpen, setIsDriveAuditOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleSelectFeed = (feed: BroadcastFeed) => {
    setCurrentFeed(feed);
  };

  const handleNextFeed = () => {
    const currentIndex = broadcasts.findIndex((b) => b.id === currentFeed.id);
    const nextIndex = (currentIndex + 1) % broadcasts.length;
    setCurrentFeed(broadcasts[nextIndex]);
  };

  const handleImportFeed = (newFeed: BroadcastFeed) => {
    setBroadcasts((prev) => {
      const exists = prev.some((b) => b.id === newFeed.id);
      if (exists) return prev;
      return [newFeed, ...prev];
    });
    setCurrentFeed(newFeed);
  };

  const handleAddStory = (newStory: Omit<CommunityStory, 'id' | 'timestamp' | 'votes'>) => {
    const created: CommunityStory = {
      ...newStory,
      id: `story-${Date.now()}`,
      timestamp: 'Just now',
      votes: 1,
    };
    setStories((prev) => [created, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-zinc-100 font-sans p-4 sm:p-6 flex flex-col justify-between gap-4 selection:bg-emerald-500 selection:text-black">
      {/* HEADER */}
      <Header
        onOpenStageSwitcher={() => setIsStageSwitcherOpen(true)}
        onOpenYouTubeScraper={() => setIsYouTubeScraperOpen(true)}
        onOpenDriveAudit={() => setIsDriveAuditOpen(true)}
        activeStageName={currentFeed.title}
      />

      {/* MAIN BENTO GRID */}
      <main className="flex-1 grid grid-cols-12 auto-rows-min lg:grid-rows-6 gap-4 py-2">
        {/* LIVE BROADCAST (COL-SPAN 8, ROW-SPAN 4) */}
        <MainBroadcast currentFeed={currentFeed} onSelectNext={handleNextFeed} />

        {/* TELEMETRY & STATUS (COL-SPAN 4, ROW-SPAN 2) */}
        <TelemetryPanel />

        {/* SCHEDULE MANIFEST (COL-SPAN 4, ROW-SPAN 4) */}
        <SchedulePanel
          broadcasts={broadcasts}
          currentFeedId={currentFeed.id}
          onSelectFeed={handleSelectFeed}
          onOpenFullManifest={() => setIsScheduleManifestOpen(true)}
        />

        {/* FEATURED CATEGORY CARDS (COL-SPAN 4 EACH, ROW-SPAN 2) */}
        <CategoryCards onSelectCategory={(cat) => setSelectedCategory(cat)} />
      </main>

      {/* FOOTER ACTION BAR */}
      <FooterTicker
        onOpenSubmitStory={() => setIsSubmitStoryOpen(true)}
        onOpenStageSwitcher={() => setIsStageSwitcherOpen(true)}
      />

      {/* MODALS */}
      <SubmitStoryModal
        isOpen={isSubmitStoryOpen}
        onClose={() => setIsSubmitStoryOpen(false)}
        onSubmit={handleAddStory}
      />

      <StageSwitcherModal
        isOpen={isStageSwitcherOpen}
        onClose={() => setIsStageSwitcherOpen(false)}
        broadcasts={broadcasts}
        currentFeedId={currentFeed.id}
        onSelectStage={handleSelectFeed}
      />

      <ScheduleManifestModal
        isOpen={isScheduleManifestOpen}
        onClose={() => setIsScheduleManifestOpen(false)}
        broadcasts={broadcasts}
        onSelectFeed={handleSelectFeed}
      />

      <CategoryDetailModal
        categoryTitle={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />

      <YouTubeScraperModal
        isOpen={isYouTubeScraperOpen}
        onClose={() => setIsYouTubeScraperOpen(false)}
        onImportFeed={handleImportFeed}
      />

      <DriveAuditModal
        isOpen={isDriveAuditOpen}
        onClose={() => setIsDriveAuditOpen(false)}
        onImportDriveFile={handleImportFeed}
      />
    </div>
  );
}
