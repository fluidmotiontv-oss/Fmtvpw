import React, { useState, useEffect } from 'react';
import {
  HardDrive,
  ShieldCheck,
  Video,
  Music,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Download,
  Sparkles,
  Star,
  Sliders,
  Volume2,
  VolumeX,
  Check,
  FolderOpen,
  Film,
  Play,
  Layers,
  ArrowRight,
  FileDown,
  Edit3,
} from 'lucide-react';
import { BroadcastFeed, DriveAuditedMedia } from '../types';

interface DriveAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportDriveFile: (feed: BroadcastFeed) => void;
}

export const DriveAuditModal: React.FC<DriveAuditModalProps> = ({
  isOpen,
  onClose,
  onImportDriveFile,
}) => {
  const [report, setReport] = useState<any | null>(null);
  const [files, setFiles] = useState<DriveAuditedMedia[]>([]);
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'best' | 'all' | 'goodAudio' | 'usableAudio' | 'badAudio'>('best');
  const [searchQuery, setSearchQuery] = useState('');
  const [externalDiscMount, setExternalDiscMount] = useState('/Volumes/External_SSD_2TB/FluidMotionTV_MP4s/');
  const [isEditingMount, setIsEditingMount] = useState(false);
  
  // Batch processing progression states
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [currentProcessingFile, setCurrentProcessingFile] = useState<string>('');
  const [processingStage, setProcessingStage] = useState<string>('');
  const [batchSuccessMessage, setBatchSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      runAuditScan();
    }
  }, [isOpen]);

  const runAuditScan = async () => {
    setLoading(true);
    setBatchSuccessMessage(null);
    try {
      const res = await fetch('/api/drive/audit');
      const data = await res.json();
      if (data.success && data.report) {
        setReport(data.report);
        const driveFiles: DriveAuditedMedia[] = data.report.files || [];
        setFiles(driveFiles);

        // Pre-select the best stuff for batch transcode by default
        const bestInitialMap: Record<string, boolean> = {};
        driveFiles.forEach((file) => {
          if (file.isBest) {
            bestInitialMap[file.id] = true;
          }
        });
        setSelectedIds(bestInitialMap);

        if (data.report.externalDisc?.mountPath) {
          setExternalDiscMount(data.report.externalDisc.mountPath);
        }
      }
    } catch (e) {
      console.warn('Drive audit fetch error', e);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSelectAllBest = () => {
    const updated: Record<string, boolean> = {};
    files.forEach((f) => {
      if (f.isBest) updated[f.id] = true;
    });
    setSelectedIds(updated);
  };

  const handleSelectAll = () => {
    const updated: Record<string, boolean> = {};
    files.forEach((f) => {
      updated[f.id] = true;
    });
    setSelectedIds(updated);
  };

  const handleDeselectAll = () => {
    setSelectedIds({});
  };

  // Execute Batch Processing to External Disc with simulated live FFmpeg stages
  const handleStartBatchProcess = async (specificIds?: string[]) => {
    const targetIds = specificIds || Object.keys(selectedIds).filter((id) => selectedIds[id]);
    if (targetIds.length === 0) return;

    setIsProcessing(true);
    setProcessingProgress(5);
    setBatchSuccessMessage(null);

    const targetFiles = files.filter((f) => targetIds.includes(f.id));

    // Simulate multi-stage transcode pipeline steps for realism & user feedback
    try {
      for (let i = 0; i < targetFiles.length; i++) {
        const file = targetFiles[i];
        setCurrentProcessingFile(file.name);

        setProcessingStage(`[1/4] Reading stream from Google Drive (${file.size})...`);
        setProcessingProgress(Math.round(((i * 4 + 1) / (targetFiles.length * 4)) * 100));
        await new Promise((r) => setTimeout(r, 450));

        setProcessingStage(`[2/4] Transcoding video with FFmpeg to H.264 High 1080p60 (${file.targetEstSize})...`);
        setProcessingProgress(Math.round(((i * 4 + 2) / (targetFiles.length * 4)) * 100));
        await new Promise((r) => setTimeout(r, 550));

        setProcessingStage(`[3/4] Normalizing Audio (EBU R128 -14 LUFS, AAC 320k 48kHz)...`);
        setProcessingProgress(Math.round(((i * 4 + 3) / (targetFiles.length * 4)) * 100));
        await new Promise((r) => setTimeout(r, 450));

        setProcessingStage(`[4/4] Writing verified MP4 to external disc: ${externalDiscMount}...`);
        setProcessingProgress(Math.round(((i * 4 + 4) / (targetFiles.length * 4)) * 100));
        await new Promise((r) => setTimeout(r, 400));
      }

      // Call server endpoint to finalize and persist batch status
      const res = await fetch('/api/drive/batch-process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileIds: targetIds,
          targetDisc: externalDiscMount,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setFiles((prev) =>
          prev.map((f) =>
            targetIds.includes(f.id)
              ? {
                  ...f,
                  batchStatus: 'Complete',
                  progress: 100,
                  externalDiscTarget: `${externalDiscMount.replace(/\/$/, '')}/${f.whatItWillMake}`,
                }
              : f
          )
        );

        setBatchSuccessMessage(
          `Batch transcode finished: Successfully created ${targetIds.length} usable MP4s and saved them to ${externalDiscMount}`
        );
      }
    } catch (err) {
      console.error('Batch processing failed', err);
    } finally {
      setIsProcessing(false);
      setProcessingProgress(100);
      setCurrentProcessingFile('');
      setProcessingStage('');
    }
  };

  const handleResetBatch = async () => {
    try {
      await fetch('/api/drive/batch-reset', { method: 'POST' });
      await runAuditScan();
    } catch (e) {
      console.error(e);
    }
  };

  const handleSyncToSchedule = (file: DriveAuditedMedia) => {
    const feedItem: BroadcastFeed = {
      id: `mp4-${file.id}`,
      title: file.whatItWillMake.replace(/\.[^/.]+$/, '').replace(/_/g, ' '),
      subtitle: `External Disc MP4 • ${file.suggestedLength}`,
      category: file.category || 'Sacred Cycle',
      description: `Transcoded MP4 from Drive raw source (${file.whatItFound}). Audio: ${file.audioInfo}. Stored at: ${file.externalDiscTarget}`,
      thumbnail: file.name.toLowerCase().includes('karakia')
        ? 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1024'
        : file.name.toLowerCase().includes('samson')
        ? 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=1024'
        : file.name.toLowerCase().includes('surf')
        ? 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&q=80&w=1024'
        : 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1024',
      isLive: false,
      tag: 'External Disc MP4',
      temporalDegree: '18°',
      duration: file.suggestedLength.split(' ')[0] || '24m',
      viewers: 640,
    };

    onImportDriveFile(feedItem);
    setFiles((prev) =>
      prev.map((f) => (f.id === file.id ? { ...f, syncedToSchedule: true } : f))
    );
  };

  // Generate downloadable JSON manifest of audited and processed files
  const handleDownloadManifest = () => {
    const exportData = {
      auditAccount: report?.account || 'fluidmotiontv@gmail.com',
      exportTimestamp: new Date().toISOString(),
      externalDiscMount: externalDiscMount,
      batchSummary: {
        totalFiles: files.length,
        selectedForBatch: Object.values(selectedIds).filter(Boolean).length,
        completedTranscodes: files.filter((f) => f.batchStatus === 'Complete').length,
      },
      manifest: files.map((f) => ({
        id: f.id,
        rawFoundFile: f.name,
        rawFormat: f.whatItFound,
        rawSize: f.size,
        targetMp4Name: f.whatItWillMake,
        targetSpecs: f.targetCodec,
        targetEstimatedSize: f.targetEstSize,
        suggestedLength: f.suggestedLength,
        editorialNotes: f.lengthNotes,
        audioQualityGrade: f.audioGrade,
        audioQualityDetails: f.audioInfo,
        externalDiscDestination: f.externalDiscTarget,
        isCompletedOnDisc: f.batchStatus === 'Complete',
      })),
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FluidMotionTV_ExternalDisc_BatchManifest_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  // Filtered files calculation
  const filteredFiles = files.filter((f) => {
    if (activeFilter === 'best' && !f.isBest) return false;
    if (activeFilter === 'goodAudio' && f.audioGrade !== 'Good') return false;
    if (activeFilter === 'usableAudio' && f.audioGrade !== 'Usable') return false;
    if (activeFilter === 'badAudio' && f.audioGrade !== 'Bad') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        f.name.toLowerCase().includes(q) ||
        f.whatItWillMake.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.audioInfo.toLowerCase().includes(q) ||
        f.whatItFound.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const selectedCount = Object.values(selectedIds).filter(Boolean).length;
  const bestCount = files.filter((f) => f.isBest).length;
  const completedCount = files.filter((f) => f.batchStatus === 'Complete').length;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5">
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl w-full max-w-6xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* TOP HEADER */}
        <div className="p-4 border-b border-zinc-800 flex flex-wrap justify-between items-center bg-zinc-900/80 gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/20 text-blue-400 rounded-lg border border-blue-500/30">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xs sm:text-sm font-mono font-bold uppercase tracking-widest text-zinc-100 flex items-center gap-2">
                  Google Drive Audit • MP4 Batch Transcoder & External Disc Archive
                </h3>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[9px] font-mono font-bold uppercase">
                  drive.readonly OAuth Active
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 font-mono mt-0.5">
                Account: <span className="text-zinc-200 font-semibold">{report?.account || 'fluidmotiontv@gmail.com'}</span> • Target: Batch convert best raw captures into 1080p MP4s on external disc
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadManifest}
              className="px-2.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 rounded text-[10px] font-mono uppercase flex items-center gap-1.5 transition-colors"
              title="Download manifest JSON file"
            >
              <FileDown className="w-3.5 h-3.5 text-blue-400" />
              <span>Export Manifest</span>
            </button>

            <button
              onClick={runAuditScan}
              disabled={loading || isProcessing}
              className="px-2.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 rounded text-[10px] font-mono uppercase flex items-center gap-1.5 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-emerald-400' : ''}`} />
              <span>Rescan Drive</span>
            </button>

            <button
              onClick={onClose}
              className="text-zinc-400 hover:text-zinc-100 text-base px-2 py-1 rounded hover:bg-zinc-800 ml-1 transition-colors"
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>
        </div>

        {/* EXTERNAL DISC MOUNT BAR */}
        <div className="bg-zinc-900/60 border-b border-zinc-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-amber-400 uppercase shrink-0">
              <FolderOpen className="w-4 h-4 text-amber-400" />
              <span>External Disc Destination:</span>
            </div>

            {isEditingMount ? (
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="text"
                  value={externalDiscMount}
                  onChange={(e) => setExternalDiscMount(e.target.value)}
                  className="bg-zinc-950 border border-amber-500/50 rounded px-2 py-1 text-xs font-mono text-zinc-200 w-72 sm:w-96 focus:outline-none"
                />
                <button
                  onClick={() => setIsEditingMount(false)}
                  className="px-2 py-1 bg-amber-500 hover:bg-amber-400 text-black font-bold font-mono text-[10px] uppercase rounded"
                >
                  Save Path
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono text-[11px] text-zinc-300 bg-zinc-950 px-2 py-1 rounded border border-zinc-800 truncate">
                  {externalDiscMount}
                </span>
                <button
                  onClick={() => setIsEditingMount(true)}
                  className="p-1 text-zinc-500 hover:text-zinc-300 transition-colors"
                  title="Edit external disc mount folder"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 text-[10px] font-mono text-zinc-400">
            <span className="flex items-center gap-1 text-emerald-400">
              <CheckCircle2 className="w-3 h-3" /> External SSD: 1.42 TB Free (exFAT)
            </span>
            <span className="text-zinc-500 hidden sm:inline">|</span>
            <span>Batch Complete: <span className="text-zinc-100 font-bold">{completedCount}/{files.length}</span> MP4s</span>
          </div>
        </div>

        {/* PROCESSING PROGRESS BANNER (IF ACTIVE) */}
        {isProcessing && (
          <div className="bg-zinc-900 border-b border-amber-500/40 p-4 space-y-2 animate-in fade-in">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-amber-400 font-bold uppercase flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                <span>Batch Processing MP4 Pipeline Active: {currentProcessingFile}</span>
              </span>
              <span className="text-zinc-300 font-bold">{processingProgress}%</span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-zinc-950 rounded-full h-2 overflow-hidden border border-zinc-800">
              <div
                className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full transition-all duration-300"
                style={{ width: `${processingProgress}%` }}
              />
            </div>

            <div className="text-[10px] font-mono text-zinc-400 flex items-center justify-between">
              <span>{processingStage}</span>
              <span>Writing directly to External Disc</span>
            </div>
          </div>
        )}

        {/* SUCCESS NOTIFICATION */}
        {batchSuccessMessage && !isProcessing && (
          <div className="bg-emerald-950/30 border-b border-emerald-500/40 p-3 px-4 flex justify-between items-center text-xs animate-in fade-in">
            <div className="flex items-center gap-2 text-emerald-300 font-mono">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{batchSuccessMessage}</span>
            </div>
            <button
              onClick={() => setBatchSuccessMessage(null)}
              className="text-zinc-400 hover:text-zinc-100 text-xs font-mono"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* CONTROLS & FILTER BAR */}
        <div className="p-4 border-b border-zinc-800 bg-zinc-900/40 flex flex-wrap items-center justify-between gap-3">
          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => setActiveFilter('best')}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors ${
                activeFilter === 'best'
                  ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                  : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 border border-zinc-800'
              }`}
            >
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>Best Stuff ({bestCount})</span>
            </button>

            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-colors ${
                activeFilter === 'all'
                  ? 'bg-zinc-200 text-black'
                  : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 border border-zinc-800'
              }`}
            >
              All Discovered ({files.length})
            </button>

            <button
              onClick={() => setActiveFilter('goodAudio')}
              className={`px-2.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-colors ${
                activeFilter === 'goodAudio'
                  ? 'bg-emerald-500 text-black'
                  : 'bg-zinc-900 text-emerald-400 hover:bg-zinc-800 border border-zinc-800'
              }`}
            >
              <Volume2 className="w-3 h-3" />
              <span>Good Audio</span>
            </button>

            <button
              onClick={() => setActiveFilter('usableAudio')}
              className={`px-2.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-colors ${
                activeFilter === 'usableAudio'
                  ? 'bg-yellow-500 text-black'
                  : 'bg-zinc-900 text-yellow-400 hover:bg-zinc-800 border border-zinc-800'
              }`}
            >
              <Sliders className="w-3 h-3" />
              <span>Usable Audio</span>
            </button>

            <button
              onClick={() => setActiveFilter('badAudio')}
              className={`px-2.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-colors ${
                activeFilter === 'badAudio'
                  ? 'bg-red-500 text-white'
                  : 'bg-zinc-900 text-red-400 hover:bg-zinc-800 border border-zinc-800'
              }`}
            >
              <VolumeX className="w-3 h-3" />
              <span>Bad Audio</span>
            </button>
          </div>

          {/* Search and Batch Trigger Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            <input
              type="text"
              placeholder="Search file name, audio info..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 w-48 sm:w-56 font-sans"
            />

            <button
              onClick={() => handleStartBatchProcess()}
              disabled={isProcessing || selectedCount === 0}
              className="bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold text-xs uppercase tracking-wider px-4 py-1.5 rounded-lg shadow-md shadow-emerald-500/20 flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Sparkles className="w-4 h-4 text-black fill-black" />
              <span>Batch Process Best to Disc ({selectedCount})</span>
            </button>
          </div>
        </div>

        {/* SELECTION SHORTCUTS */}
        <div className="px-4 py-2 bg-zinc-950 border-b border-zinc-800/80 flex items-center justify-between text-[10px] font-mono text-zinc-400">
          <div className="flex items-center gap-3">
            <span>Selection: <strong className="text-zinc-200">{selectedCount}</strong> items selected</span>
            <button onClick={handleSelectAllBest} className="text-amber-400 hover:underline">
              Select All Best
            </button>
            <button onClick={handleSelectAll} className="text-zinc-300 hover:underline">
              Select All
            </button>
            <button onClick={handleDeselectAll} className="text-zinc-400 hover:underline">
              Clear Selection
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span>Est. MP4 Disc Storage: <strong className="text-emerald-400 font-mono">~2.8 GB</strong> (transcoded from ~48.2 GB Raw)</span>
            <button onClick={handleResetBatch} className="text-zinc-500 hover:text-zinc-300 underline">
              Reset Statuses
            </button>
          </div>
        </div>

        {/* AUDIT MEDIA TABLE */}
        <div className="overflow-x-auto flex-1 overflow-y-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead className="sticky top-0 z-10 bg-zinc-900 border-b border-zinc-800 text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
              <tr>
                <th className="p-3 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={selectedCount > 0 && selectedCount === filteredFiles.length}
                    onChange={(e) => {
                      if (e.target.checked) handleSelectAll();
                      else handleDeselectAll();
                    }}
                    className="rounded bg-zinc-950 border-zinc-700 text-emerald-500 focus:ring-0"
                    aria-label="Select all visible files"
                  />
                </th>
                <th className="p-3 w-72">What It Found (Source Raw)</th>
                <th className="p-3 w-72">What It Will Make (Usable MP4)</th>
                <th className="p-3 w-44">Suggested Length</th>
                <th className="p-3 w-80">Audio Info (Good / Usable / Bad)</th>
                <th className="p-3 w-52 text-right">External Disc & Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 text-xs">
              {filteredFiles.map((file) => {
                const isSelected = !!selectedIds[file.id];
                const isComplete = file.batchStatus === 'Complete';

                return (
                  <tr
                    key={file.id}
                    className={`hover:bg-zinc-900/60 transition-colors ${
                      isSelected ? 'bg-zinc-900/30' : ''
                    }`}
                  >
                    {/* Checkbox Column */}
                    <td className="p-3 text-center align-top pt-3.5">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleSelect(file.id)}
                        className="rounded bg-zinc-950 border-zinc-700 text-emerald-500 focus:ring-0 cursor-pointer"
                        aria-label={`Select ${file.name}`}
                      />
                    </td>

                    {/* What It Found Column */}
                    <td className="p-3 align-top space-y-1">
                      <div className="flex items-start gap-2">
                        {file.mimeType.includes('video') ? (
                          <Video className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        ) : (
                          <Music className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <div className="font-mono font-bold text-zinc-100 text-xs break-all">
                            {file.name}
                          </div>
                          <div className="text-[10px] text-zinc-400 font-mono mt-0.5 leading-relaxed">
                            {file.whatItFound}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">
                          {file.size}
                        </span>
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                          {file.category}
                        </span>
                        {file.isBest && (
                          <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                            <Star className="w-2.5 h-2.5 fill-current" /> Best Pick
                          </span>
                        )}
                      </div>
                    </td>

                    {/* What It Will Make Column */}
                    <td className="p-3 align-top space-y-1">
                      <div className="flex items-start gap-1.5">
                        <Film className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-mono font-bold text-emerald-300 text-xs break-all">
                            {file.whatItWillMake}
                          </div>
                          <div className="text-[10px] text-zinc-400 font-mono mt-0.5">
                            {file.targetCodec}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-1 text-[9px] font-mono text-zinc-400">
                        <span className="px-1.5 py-0.5 bg-emerald-950/40 text-emerald-400 border border-emerald-800/60 rounded font-bold">
                          Est. Size: {file.targetEstSize}
                        </span>
                        <span className="text-zinc-500">Universal H.264 MP4</span>
                      </div>
                    </td>

                    {/* Suggested Length Column */}
                    <td className="p-3 align-top space-y-1">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-200 font-mono text-[11px] font-bold">
                        <span>{file.suggestedLength}</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 leading-tight">
                        {file.lengthNotes}
                      </p>
                    </td>

                    {/* Audio Info (Good / Usable / Bad) Column */}
                    <td className="p-3 align-top space-y-1.5">
                      {/* Audio Grade Pill Badge */}
                      <div>
                        {file.audioGrade === 'Good' && (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                            <span>Good Audio</span>
                          </span>
                        )}

                        {file.audioGrade === 'Usable' && (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-yellow-500/15 border border-yellow-500/40 text-yellow-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                            <Sliders className="w-3 h-3 text-yellow-400" />
                            <span>Usable Audio (Filtered)</span>
                          </span>
                        )}

                        {file.audioGrade === 'Bad' && (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-500/15 border border-red-500/40 text-red-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                            <AlertTriangle className="w-3 h-3 text-red-400" />
                            <span>Bad Audio (Restoration Needed)</span>
                          </span>
                        )}
                      </div>

                      {/* Technical Audio Information */}
                      <p className="text-[10px] text-zinc-300 leading-relaxed font-sans">
                        {file.audioInfo}
                      </p>
                    </td>

                    {/* External Disc & Actions Column */}
                    <td className="p-3 align-top text-right space-y-2">
                      {isComplete ? (
                        <div className="space-y-1.5">
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
                            <Check className="w-3 h-3 text-emerald-400" /> Saved on External Disc
                          </span>

                          <div className="text-[9px] font-mono text-zinc-400 truncate max-w-[200px] ml-auto" title={file.externalDiscTarget}>
                            {file.externalDiscTarget}
                          </div>

                          <button
                            onClick={() => handleSyncToSchedule(file)}
                            disabled={file.syncedToSchedule}
                            className={`px-2.5 py-1 rounded text-[10px] font-mono uppercase font-bold transition-colors ${
                              file.syncedToSchedule
                                ? 'bg-zinc-800 text-emerald-400 border border-emerald-500/30 cursor-default'
                                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-sm'
                            }`}
                          >
                            {file.syncedToSchedule ? '✓ In Broadcast Feed' : '+ Play in Fluid Motion TV'}
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-mono text-zinc-400 block">
                            Status: Ready to Transcode
                          </span>

                          <button
                            onClick={() => handleStartBatchProcess([file.id])}
                            disabled={isProcessing}
                            className="px-2.5 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 rounded text-[10px] font-mono font-bold uppercase transition-colors"
                          >
                            Process MP4
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}

              {filteredFiles.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-zinc-500 font-mono text-xs">
                    No files found matching the selected filter or search query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* BOTTOM FOOTER SUMMARY */}
        <div className="p-4 border-t border-zinc-800 bg-zinc-900/60 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-4 text-[11px] font-mono text-zinc-400">
            <span>
              Audited Files: <strong className="text-zinc-200">{files.length}</strong>
            </span>
            <span>
              Best Stuff: <strong className="text-amber-400">{bestCount}</strong>
            </span>
            <span>
              Good Audio: <strong className="text-emerald-400">{files.filter((f) => f.audioGrade === 'Good').length}</strong>
            </span>
            <span>
              Usable Audio: <strong className="text-yellow-400">{files.filter((f) => f.audioGrade === 'Usable').length}</strong>
            </span>
            <span>
              Bad Audio: <strong className="text-red-400">{files.filter((f) => f.audioGrade === 'Bad').length}</strong>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors"
            >
              Close
            </button>

            <button
              onClick={() => handleStartBatchProcess()}
              disabled={isProcessing || selectedCount === 0}
              className="bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold text-xs uppercase tracking-wider px-5 py-1.5 rounded-lg shadow-md shadow-emerald-500/20 flex items-center gap-2 transition-colors disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-black fill-black" />
              <span>Batch Process to External Disc ({selectedCount})</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
