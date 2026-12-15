import React, { useState, useEffect, useRef } from 'react';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Share2, 
  PhoneOff, 
  Sparkles, 
  MessageSquare, 
  Users, 
  FileText, 
  CheckSquare, 
  ShieldCheck, 
  Globe, 
  Volume2, 
  VolumeX, 
  Sliders, 
  Smile, 
  Maximize2, 
  Minimize2, 
  ChevronRight, 
  ChevronLeft, 
  Search, 
  Download, 
  Plus, 
  Check, 
  Pin, 
  Settings, 
  LayoutGrid, 
  Tv, 
  MoreVertical,
  Activity,
  Cpu,
  Layers,
  Flame,
  ThumbsUp,
  Heart,
  Zap,
  Play,
  Pause
} from 'lucide-react';
import { 
  PARTICIPANTS as INITIAL_PARTICIPANTS, 
  LIVE_SCRIPT_FEED, 
  INITIAL_KEY_POINTS, 
  INITIAL_ACTION_ITEMS, 
  SUPPORTED_TRANSLATION_LANGUAGES 
} from '../mock/meetingData';

export default function LiveRoomView({ onLeaveMeeting, showToast }) {
  // Call Controls State
  const [micActive, setMicActive] = useState(true);
  const [cameraActive, setCameraActive] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [noiseCancellation, setNoiseCancellation] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('Hindi');
  const [isSideBarOpen, setIsSideBarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('transcript'); // 'transcript' | 'insights' | 'attendance'
  const [layoutMode, setLayoutMode] = useState('grid'); // 'grid' | 'spotlight'
  const [pinnedParticipantId, setPinnedParticipantId] = useState(null);

  // Time & Simulation State
  const [callSeconds, setCallSeconds] = useState(1124); // ~18m 44s
  const [participants, setParticipants] = useState(INITIAL_PARTICIPANTS);
  const [activeSpeakerId, setActiveSpeakerId] = useState('usr-priya');
  const [transcriptFeed, setTranscriptFeed] = useState(LIVE_SCRIPT_FEED);
  const [keyPoints, setKeyPoints] = useState(INITIAL_KEY_POINTS);
  const [actionItems, setActionItems] = useState(INITIAL_ACTION_ITEMS);
  const [transcriptSearch, setTranscriptSearch] = useState('');
  const [isSimulatingFeed, setIsSimulatingFeed] = useState(true);
  const [floatingReactions, setFloatingReactions] = useState([]);
  const [newActionText, setNewActionText] = useState('');
  const [newActionAssignee, setNewActionAssignee] = useState('Alex Rivera');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showLanguagePicker, setShowLanguagePicker] = useState(false);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);

  const transcriptEndRef = useRef(null);

  // Ticking call duration
  useEffect(() => {
    const timer = setInterval(() => {
      setCallSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format call duration MM:SS
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Auto-scroll transcript when new items arrive
  useEffect(() => {
    if (activeTab === 'transcript' && transcriptEndRef.current) {
      transcriptEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [transcriptFeed, activeTab]);

  // Periodic active speaker oscillation simulation if enabled
  useEffect(() => {
    if (!isSimulatingFeed) return;
    const speakerIds = ['usr-priya', 'usr-marcus', 'usr-david', 'usr-sofia', 'usr-elena'];
    const interval = setInterval(() => {
      const nextId = speakerIds[Math.floor(Math.random() * speakerIds.length)];
      setActiveSpeakerId(nextId);
      
      // Update participants speaking state
      setParticipants(prev => prev.map(p => ({
        ...p,
        speaking: p.id === nextId,
        audioLevel: p.id === nextId ? Math.floor(Math.random() * 40 + 55) : 0
      })));
    }, 7000);

    return () => clearInterval(interval);
  }, [isSimulatingFeed]);

  // Handle toggling noise cancellation
  const handleToggleNoise = () => {
    const newState = !noiseCancellation;
    setNoiseCancellation(newState);
    showToast(
      newState 
        ? 'ONNX Noise Cancellation: ACTIVE (98.4% ambient suppression)' 
        : 'AI Noise Cancellation: BYPASSED (Raw audio input)', 
      newState ? 'success' : 'info'
    );
  };

  // Handle language change
  const handleLanguageChange = (lang) => {
    setSelectedLanguage(lang);
    setShowLanguagePicker(false);
    showToast(`Real-Time Translation: ${lang === 'none' ? 'English (Original)' : lang}`, 'info');
  };

  // Trigger floating reaction
  const sendReaction = (emoji) => {
    const id = Date.now() + Math.random();
    setFloatingReactions(prev => [...prev, { id, emoji, x: Math.random() * 60 + 20 }]);
    setTimeout(() => {
      setFloatingReactions(prev => prev.filter(r => r.id !== id));
    }, 2500);
  };

  // Toggle action item completed
  const toggleActionItem = (id) => {
    setActionItems(prev => prev.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
    showToast('Action item status updated', 'info');
  };

  // Add new action item
  const handleAddActionItem = (e) => {
    e.preventDefault();
    if (!newActionText.trim()) return;

    const newItem = {
      id: `ai-${Date.now()}`,
      task: newActionText.trim(),
      assignee: newActionAssignee,
      assigneeAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      dueDate: 'Nov 24, 2026',
      priority: 'Medium',
      completed: false,
      timestamp: formatTime(callSeconds)
    };

    setActionItems(prev => [newItem, ...prev]);
    setNewActionText('');
    showToast(`Action item assigned to ${newActionAssignee}`, 'success');
  };

  // Export Attendance CSV
  const handleExportAttendanceCSV = () => {
    const headers = ['Participant Name', 'Role', 'Join Time', 'Status', 'Biometric Score', 'Face ID Verified', 'Attention Engagement'];
    const rows = participants.map(p => [
      `"${p.name}"`,
      `"${p.role}"`,
      `"${p.joinedAt}"`,
      `"${p.status}"`,
      `"${p.biometricScore}"`,
      `"${p.verified ? 'Verified (SHA-256)' : 'Unverified'}"`,
      `"${p.attentionScore}%"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `MeetAI_Biometric_Attendance_Sprint44_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Biometric attendance CSV exported successfully!', 'success');
  };

  // Filtered transcript
  const filteredTranscript = transcriptFeed.filter(line => {
    if (!transcriptSearch.trim()) return true;
    const q = transcriptSearch.toLowerCase();
    return line.text.toLowerCase().includes(q) || line.speaker.toLowerCase().includes(q);
  });

  // Current active speaker details
  const currentActiveSpeaker = participants.find(p => p.id === activeSpeakerId) || participants[1];

  // Latest spoken text snippet for floating video subtitles
  const latestSpokenItem = transcriptFeed[transcriptFeed.length - 1];

  return (
    <div className="relative flex flex-col h-[calc(100vh-5rem)] max-h-[920px] rounded-3xl overflow-hidden glass-panel border border-slate-800 shadow-2xl bg-slate-950">
      
      {/* Floating Reaction Bubbles Animation */}
      <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
        {floatingReactions.map(r => (
          <div
            key={r.id}
            style={{ left: `${r.x}%` }}
            className="absolute bottom-20 text-3xl animate-float-fade"
          >
            {r.emoji}
          </div>
        ))}
      </div>

      {/* Top Meeting Header Bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800/90 bg-slate-900/80 backdrop-blur-md">
        
        {/* Title & Live Status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
              REC & TRANSCRIBING
            </span>
          </div>

          <div className="h-4 w-px bg-slate-700 hidden sm:block"></div>

          <div>
            <h2 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <span>Sprint 44 Architecture & Review Sync</span>
              <span className="text-xs text-slate-400 font-mono font-normal hidden md:inline">
                (eng-sprint-44)
              </span>
            </h2>
          </div>
        </div>

        {/* Center Indicators */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Live Call Duration */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 border border-slate-800 text-xs font-mono text-indigo-300">
            <Activity className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span>{formatTime(callSeconds)}</span>
          </div>

          {/* Adaptive Video Quality Badge */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 border border-emerald-500/30 text-xs font-mono text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>1080p HD • Optimal (21ms)</span>
          </div>

          {/* Biometric Shield Pill */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-950/50 border border-indigo-500/30 text-xs text-indigo-200">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
            <span>6/6 Face-ID Verified</span>
          </div>
        </div>

        {/* Right Switchers */}
        <div className="flex items-center gap-2">
          {/* Layout mode switcher */}
          <button
            onClick={() => setLayoutMode(layoutMode === 'grid' ? 'spotlight' : 'grid')}
            className={`p-2 rounded-xl text-xs font-medium border transition-colors ${
              layoutMode === 'spotlight'
                ? 'bg-indigo-600 text-white border-indigo-500'
                : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:text-white'
            }`}
            title="Toggle Speaker Spotlight / Grid"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>

          {/* Sidebar Toggle */}
          <button
            onClick={() => setIsSideBarOpen(!isSideBarOpen)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
              isSideBarOpen
                ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-indigo-400/40 shadow-lg shadow-indigo-600/20'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
            <span className="hidden sm:inline">AI Co-Pilot</span>
            {isSideBarOpen ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
          </button>
        </div>

      </div>

      {/* Main Center Area: Video Stage + Collapsible AI Sidebar */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Video Canvas Stage */}
        <div className="flex-1 flex flex-col p-3 sm:p-4 overflow-hidden relative bg-slate-950/90">
          
          {/* Screen Share Mode View */}
          {isScreenSharing ? (
            <div className="flex-1 flex flex-col rounded-2xl overflow-hidden bg-slate-900 border border-indigo-500/40 relative shadow-2xl">
              {/* Screen share header */}
              <div className="flex items-center justify-between px-4 py-2 bg-slate-950/90 border-b border-slate-800 text-xs">
                <div className="flex items-center gap-2 text-indigo-300 font-semibold">
                  <Tv className="w-4 h-4 text-indigo-400" />
                  <span>Alex Rivera (You) is sharing: Architecture Topology & Render Benchmarks</span>
                </div>
                <button
                  onClick={() => setIsScreenSharing(false)}
                  className="px-2.5 py-1 rounded bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 text-xs font-medium border border-rose-500/30"
                >
                  Stop Sharing
                </button>
              </div>

              {/* Simulated Screen Content: High-tech architecture diagram */}
              <div className="flex-1 p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/40 overflow-y-auto flex flex-col justify-center">
                <div className="max-w-3xl mx-auto w-full space-y-4">
                  <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono uppercase text-indigo-400 tracking-wider">
                        WebRTC Edge Topology & Latency Map
                      </span>
                      <span className="text-xs font-mono text-emerald-400">P99: 18.2ms • Loss: 0.0%</span>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="p-3 rounded-lg bg-slate-950 border border-indigo-500/30">
                        <div className="text-xs text-slate-400">OffscreenCanvas</div>
                        <div className="text-xl font-bold text-emerald-400 mt-1">18ms</div>
                        <div className="text-[10px] text-slate-500">-72% from 64ms</div>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-950 border border-indigo-500/30">
                        <div className="text-xs text-slate-400">TURN Relay (EU/APAC)</div>
                        <div className="text-xl font-bold text-indigo-400 mt-1">24% Cut</div>
                        <div className="text-[10px] text-slate-500">Frankfurt & Tokyo Hubs</div>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-950 border border-indigo-500/30">
                        <div className="text-xs text-slate-400">ONNX AI Noise Filter</div>
                        <div className="text-xl font-bold text-violet-400 mt-1">4.2ms</div>
                        <div className="text-[10px] text-slate-500">WebAssembly SIMD</div>
                      </div>
                    </div>
                  </div>

                  {/* Architecture Diagram Faux SVG / Graphic */}
                  <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 flex items-center justify-around text-xs font-mono">
                    <div className="px-3 py-2 rounded bg-indigo-600/30 border border-indigo-500/50 text-indigo-300 text-center">
                      WebRTC Client<br/><span className="text-[10px] text-slate-400">OffscreenCanvas</span>
                    </div>
                    <span className="text-indigo-400">─── 18ms ───▶</span>
                    <div className="px-3 py-2 rounded bg-violet-600/30 border border-violet-500/50 text-violet-300 text-center">
                      Edge SFU Cluster<br/><span className="text-[10px] text-slate-400">SIMD Filter</span>
                    </div>
                    <span className="text-violet-400">─── 4.2ms ───▶</span>
                    <div className="px-3 py-2 rounded bg-emerald-600/30 border border-emerald-500/50 text-emerald-300 text-center">
                      AI Biometric & Speech<br/><span className="text-[10px] text-slate-400">Zero-Knowledge</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Participant Strip over Shared Screen */}
              <div className="absolute bottom-3 right-3 flex items-center gap-2 p-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-800">
                {participants.slice(0, 4).map(p => (
                  <div key={p.id} className="relative w-12 h-10 rounded-lg overflow-hidden border border-slate-700">
                    <img src={p.avatar} alt={p.name} className="w-full h-full object-cover" />
                    {p.speaking && (
                      <span className="absolute inset-0 border-2 border-indigo-500 rounded-lg animate-pulse"></span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : layoutMode === 'spotlight' ? (
            /* Spotlight Mode: Large speaker on top, strip below */
            <div className="flex-1 flex flex-col gap-3 overflow-hidden">
              <div className="flex-1 relative rounded-2xl overflow-hidden bg-slate-900 border-2 border-indigo-500/60 shadow-2xl">
                <img 
                  src={currentActiveSpeaker.avatar} 
                  alt={currentActiveSpeaker.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-indigo-500/50 text-xs font-semibold text-indigo-300 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
                    Active Speaker: {currentActiveSpeaker.name}
                  </span>
                  <span className="px-2 py-1 rounded bg-slate-950/80 text-[10px] font-mono text-emerald-300 border border-emerald-500/30">
                    {currentActiveSpeaker.connection}
                  </span>
                </div>
              </div>

              {/* Strip of other participants */}
              <div className="h-24 flex items-center gap-3 overflow-x-auto pb-1">
                {participants.map(p => (
                  <button 
                    key={p.id}
                    onClick={() => setActiveSpeakerId(p.id)}
                    className={`relative w-36 h-full shrink-0 rounded-xl overflow-hidden border transition-all ${
                      p.id === activeSpeakerId ? 'border-indigo-500 ring-2 ring-indigo-500/50' : 'border-slate-800 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img src={p.avatar} alt={p.name} className="w-full h-full object-cover" />
                    <div className="absolute bottom-1 left-1 right-1 bg-slate-950/80 px-1.5 py-0.5 rounded text-[10px] text-white truncate font-medium">
                      {p.name.replace(' (You)', '')}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Responsive Grid Mode: 6 Participants (2x3 or 3x2) */
            <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-fr overflow-hidden">
              {participants.map((p) => {
                const isCurrentActive = p.speaking || p.id === activeSpeakerId;
                const isUser = p.id === 'usr-alex';
                const isCamOn = isUser ? cameraActive : p.videoOn;
                const isMuted = isUser ? !micActive : p.muted;

                return (
                  <div
                    key={p.id}
                    className={`relative rounded-2xl overflow-hidden bg-slate-900 border transition-all duration-300 flex flex-col justify-between group ${
                      isCurrentActive
                        ? 'speaker-glow border-indigo-500/80 ring-2 ring-indigo-500/40'
                        : 'border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    {/* Video Feeds or High-Res Avatar */}
                    {isCamOn ? (
                      <div className="absolute inset-0">
                        <img
                          src={p.avatar}
                          alt={p.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40 pointer-events-none"></div>
                      </div>
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/40">
                        <div className="w-20 h-20 rounded-full bg-slate-800 border-2 border-indigo-500/30 flex items-center justify-center text-xl font-bold text-white shadow-xl">
                          {p.initials}
                        </div>
                        <span className="text-xs text-slate-400 mt-2">Camera turned off</span>
                      </div>
                    )}

                    {/* Top Tile Badge Bar */}
                    <div className="relative z-10 p-2.5 flex items-center justify-between gap-1">
                      
                      {/* Live Face-Recognition Attendance Status Badge */}
                      <div 
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-emerald-500/40 text-[10px] font-medium text-emerald-300 shadow-md"
                        title={`Facial Biometric Match: ${p.biometricScore} Confidence • Signed at ${p.verifiedAt}`}
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="font-sans font-semibold">Verified</span>
                        <span className="text-slate-400 hidden sm:inline">• {p.verifiedAt}</span>
                      </div>

                      {/* Connection Quality & Pin Button */}
                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded bg-slate-950/80 backdrop-blur-md text-[10px] font-mono text-slate-300 border border-slate-700">
                          {p.connection.split('•')[0]}
                        </span>
                        <button
                          onClick={() => {
                            setActiveSpeakerId(p.id);
                            setLayoutMode('spotlight');
                          }}
                          className="p-1 rounded bg-slate-950/70 text-slate-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Pin Spotlight"
                        >
                          <Pin className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>

                    {/* Bottom Tile Info Bar */}
                    <div className="relative z-10 p-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {/* Audio Speaking Wave or Mute Icon */}
                        {isMuted ? (
                          <div className="p-1 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30">
                            <MicOff className="w-3.5 h-3.5" />
                          </div>
                        ) : isCurrentActive ? (
                          <div className="flex items-center gap-0.5 h-4 px-1.5 py-0.5 rounded bg-indigo-500/30 border border-indigo-400/40">
                            <span className="w-1 bg-indigo-400 rounded-full wave-bar-1"></span>
                            <span className="w-1 bg-indigo-300 rounded-full wave-bar-2"></span>
                            <span className="w-1 bg-violet-400 rounded-full wave-bar-3"></span>
                            <span className="w-1 bg-indigo-400 rounded-full wave-bar-4"></span>
                          </div>
                        ) : (
                          <div className="p-1 rounded bg-slate-800/80 text-emerald-400 border border-slate-700">
                            <Mic className="w-3.5 h-3.5" />
                          </div>
                        )}

                        <div className="bg-slate-950/85 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                          <span className="text-xs font-semibold text-white">
                            {p.name}
                          </span>
                          <span className="text-[10px] text-slate-400 ml-1.5 hidden sm:inline">
                            {p.role.split('(')[0]}
                          </span>
                        </div>
                      </div>

                      {/* Engagement Score badge */}
                      <div className="text-[10px] font-mono text-slate-300 bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800 hidden sm:block">
                        Att: {p.attentionScore}%
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

          {/* Floating Real-Time Subtitle Translation Bar on Video Feed */}
          {selectedLanguage !== 'none' && latestSpokenItem && (
            <div className="absolute bottom-5 left-8 right-8 z-20 pointer-events-none flex justify-center">
              <div className="max-w-2xl w-full p-3.5 rounded-2xl bg-slate-950/90 backdrop-blur-xl border border-indigo-500/40 shadow-2xl text-center space-y-1 animate-fadeIn">
                <div className="flex items-center justify-center gap-2 text-[11px] font-semibold text-indigo-400">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Meet-AI Live Translation: {latestSpokenItem.speaker} ({selectedLanguage})</span>
                </div>
                <div className="text-xs sm:text-sm font-medium text-white font-sans">
                  "{latestSpokenItem.translations[selectedLanguage] || latestSpokenItem.text}"
                </div>
                <div className="text-[11px] text-slate-400 italic">
                  Original: "{latestSpokenItem.text}"
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Collapsible Right AI Co-Pilot Sidebar */}
        {isSideBarOpen && (
          <aside className="w-80 sm:w-96 border-l border-slate-800/90 bg-slate-950 flex flex-col overflow-hidden animate-slideInRight">
            
            {/* Sidebar Navigation Tabs */}
            <div className="p-3 border-b border-slate-800/80 bg-slate-900/60">
              <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
                <button
                  onClick={() => setActiveTab('transcript')}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'transcript'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Transcript</span>
                </button>

                <button
                  onClick={() => setActiveTab('insights')}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'insights'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI Insights</span>
                </button>

                <button
                  onClick={() => setActiveTab('attendance')}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'attendance'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Attendance</span>
                </button>
              </div>
            </div>

            {/* TAB 1: Live Transcript Feed */}
            {activeTab === 'transcript' && (
              <div className="flex-1 flex flex-col overflow-hidden">
                
                {/* Search & Simulation Bar */}
                <div className="p-3 border-b border-slate-800/60 flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-500" />
                    <input
                      type="text"
                      value={transcriptSearch}
                      onChange={(e) => setTranscriptSearch(e.target.value)}
                      placeholder="Search speech feed..."
                      className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <button
                    onClick={() => {
                      setIsSimulatingFeed(!isSimulatingFeed);
                      showToast(isSimulatingFeed ? 'Paused live simulation' : 'Resumed live speech simulation', 'info');
                    }}
                    className={`p-1.5 rounded-lg border text-xs font-medium flex items-center gap-1 ${
                      isSimulatingFeed 
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' 
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                    title={isSimulatingFeed ? 'Pause Live Speech Sim' : 'Play Live Speech Sim'}
                  >
                    {isSimulatingFeed ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Scrolling Transcript Lines */}
                <div className="flex-1 p-3 space-y-3.5 overflow-y-auto">
                  {filteredTranscript.map((line) => {
                    const translatedText = line.translations && line.translations[selectedLanguage];
                    const isDecision = line.isKeyDecision;

                    return (
                      <div 
                        key={line.id} 
                        className={`p-3 rounded-xl border text-xs transition-colors ${
                          isDecision 
                            ? 'bg-indigo-950/40 border-indigo-500/40' 
                            : 'bg-slate-900/60 border-slate-800/70 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-white">{line.speaker}</span>
                            {isDecision && (
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                                KEY DECISION
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] font-mono text-slate-400">{line.timestamp}</span>
                        </div>

                        {/* Original English */}
                        <p className="text-slate-300 leading-relaxed font-sans">
                          {line.text}
                        </p>

                        {/* Live Translated Subtitle text underneath each line */}
                        {selectedLanguage !== 'none' && translatedText && (
                          <div className="mt-2 pt-2 border-t border-slate-800/80 text-[11px] text-indigo-300 flex items-start gap-1.5">
                            <Globe className="w-3 h-3 text-indigo-400 mt-0.5 shrink-0" />
                            <span className="italic">{translatedText}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  <div ref={transcriptEndRef} />
                </div>

                {/* Subtitle language indicator bottom */}
                <div className="p-2.5 border-t border-slate-800 bg-slate-900/80 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Translation: <strong className="text-white">{selectedLanguage}</strong></span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">Whisper-Large v3</span>
                </div>

              </div>
            )}

            {/* TAB 2: Live AI Insights (Key Points & Action Items) */}
            {activeTab === 'insights' && (
              <div className="flex-1 flex flex-col overflow-hidden">
                <div className="flex-1 p-3 space-y-5 overflow-y-auto">
                  
                  {/* Key Points Category */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-400">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Real-Time Key Points ({keyPoints.length})</span>
                      </div>
                      <span className="text-[10px] text-slate-500">Auto-Generated</span>
                    </div>

                    <div className="space-y-2">
                      {keyPoints.map((kp) => (
                        <div key={kp.id} className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 font-mono">
                              {kp.badge}
                            </span>
                            <span className="text-[10px] text-slate-400">{kp.timestamp}</span>
                          </div>
                          <p className="text-xs text-slate-200 leading-snug">
                            {kp.text}
                          </p>
                          <div className="text-[10px] text-slate-400">
                            Raised by <span className="text-indigo-300 font-medium">{kp.speaker}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Items Category with Interactive Checkboxes */}
                  <div className="space-y-2.5 pt-2 border-t border-slate-800">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                        <CheckSquare className="w-3.5 h-3.5" />
                        <span>Live Action Items ({actionItems.length})</span>
                      </div>
                      <span className="text-[10px] text-slate-500">Interactive</span>
                    </div>

                    <div className="space-y-2">
                      {actionItems.map((item) => (
                        <div 
                          key={item.id}
                          className={`p-3 rounded-xl border transition-all text-xs ${
                            item.completed 
                              ? 'bg-slate-900/30 border-slate-800/60 opacity-60' 
                              : 'bg-slate-900/80 border-slate-800 hover:border-indigo-500/40'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <button
                              onClick={() => toggleActionItem(item.id)}
                              className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                                item.completed 
                                  ? 'bg-emerald-600 border-emerald-500 text-white' 
                                  : 'border-slate-600 hover:border-indigo-400'
                              }`}
                            >
                              {item.completed && <Check className="w-3 h-3" />}
                            </button>

                            <div className="flex-1 space-y-1">
                              <p className={`text-xs ${item.completed ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                                {item.task}
                              </p>

                              <div className="flex items-center justify-between pt-1">
                                <div className="flex items-center gap-1.5">
                                  <img 
                                    src={item.assigneeAvatar} 
                                    alt={item.assignee} 
                                    className="w-4 h-4 rounded-full object-cover"
                                  />
                                  <span className="text-[10px] text-indigo-300 font-medium">
                                    {item.assignee}
                                  </span>
                                </div>

                                <span className={`text-[9px] px-1.5 py-0.2 rounded font-semibold ${
                                  item.priority === 'Urgent' 
                                    ? 'bg-rose-500/20 text-rose-300' 
                                    : 'bg-indigo-500/20 text-indigo-300'
                                }`}>
                                  {item.priority}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Add Action Item Quick Input */}
                    <form onSubmit={handleAddActionItem} className="mt-3 space-y-2">
                      <input
                        type="text"
                        value={newActionText}
                        onChange={(e) => setNewActionText(e.target.value)}
                        placeholder="+ Add custom action item..."
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                      />
                      <div className="flex items-center justify-between gap-2">
                        <select
                          value={newActionAssignee}
                          onChange={(e) => setNewActionAssignee(e.target.value)}
                          className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] text-slate-300 focus:outline-none"
                        >
                          {participants.map(p => (
                            <option key={p.id} value={p.name.replace(' (You)', '')}>
                              Assign: {p.name.replace(' (You)', '')}
                            </option>
                          ))}
                        </select>
                        <button
                          type="submit"
                          className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold transition-colors"
                        >
                          Add Item
                        </button>
                      </div>
                    </form>

                  </div>

                </div>
              </div>
            )}

            {/* TAB 3: Biometric Attendance Tracker */}
            {activeTab === 'attendance' && (
              <div className="flex-1 flex flex-col overflow-hidden">
                
                {/* Attendance Summary Header */}
                <div className="p-3 border-b border-slate-800 bg-slate-900/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-white">
                      Live Biometric Roster
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      100% Verified
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400">
                    Facial geometry vectors cryptographically verified upon join.
                  </p>

                  <button
                    onClick={handleExportAttendanceCSV}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-semibold shadow-md transition-all active:scale-98"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export Attendance CSV</span>
                  </button>
                </div>

                {/* Participant Biometric List */}
                <div className="flex-1 p-3 space-y-2.5 overflow-y-auto">
                  {participants.map((p) => (
                    <div 
                      key={p.id}
                      className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="relative">
                            <img src={p.avatar} alt={p.name} className="w-8 h-8 rounded-full object-cover" />
                            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-950"></span>
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-white leading-tight">
                              {p.name}
                            </div>
                            <div className="text-[10px] text-slate-400">
                              Joined {p.joinedAt}
                            </div>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-[10px] font-mono font-bold text-emerald-400 block">
                            {p.biometricScore}
                          </span>
                          <span className="text-[9px] text-slate-500">Biometric Match</span>
                        </div>
                      </div>

                      {/* Attention & Status Bar */}
                      <div className="space-y-1 pt-1 border-t border-slate-800/60">
                        <div className="flex items-center justify-between text-[10px] text-slate-400">
                          <span>Engagement Score</span>
                          <span className="font-mono text-indigo-300 font-semibold">{p.attentionScore}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full"
                            style={{ width: `${p.attentionScore}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

          </aside>
        )}

      </div>

      {/* Bottom Interactive Control Bar */}
      <div className="px-4 py-3 border-t border-slate-800/90 bg-slate-950/95 backdrop-blur-xl flex flex-wrap items-center justify-between gap-3">
        
        {/* Left Section: AI Noise Cancellation & Live Waveform */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleToggleNoise}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
              noiseCancellation
                ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/40 shadow-inner'
                : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
            title="Toggle AI ONNX Noise Cancellation"
          >
            {noiseCancellation ? (
              <Sliders className="w-4 h-4 text-indigo-400 animate-pulse" />
            ) : (
              <Sliders className="w-4 h-4 text-slate-500" />
            )}
            <div className="text-left hidden sm:block">
              <div className="leading-tight">AI Noise Suppression</div>
              <div className="text-[9px] text-slate-400 font-mono">
                {noiseCancellation ? 'ONNX SIMD: 98.4% Suppressed' : 'Raw Audio: Disabled'}
              </div>
            </div>
          </button>

          {/* Audio Waveform Visualizer */}
          {noiseCancellation && (
            <div className="flex items-center gap-1 h-5 px-2.5 py-1 rounded-lg bg-slate-900 border border-indigo-500/30">
              <span className="w-1 bg-indigo-400 rounded-full wave-bar-1"></span>
              <span className="w-1 bg-violet-400 rounded-full wave-bar-2"></span>
              <span className="w-1 bg-cyan-400 rounded-full wave-bar-3"></span>
              <span className="w-1 bg-indigo-400 rounded-full wave-bar-4"></span>
              <span className="w-1 bg-violet-300 rounded-full wave-bar-5"></span>
            </div>
          )}
        </div>

        {/* Center Section: Core WebRTC Controls */}
        <div className="flex items-center gap-2">
          
          {/* Mic Button */}
          <button
            onClick={() => {
              setMicActive(!micActive);
              showToast(micActive ? 'Microphone muted' : 'Microphone unmuted', 'info');
            }}
            className={`p-3 rounded-2xl border transition-all ${
              micActive
                ? 'bg-slate-800/90 hover:bg-slate-700 text-white border-slate-700 shadow-md'
                : 'bg-rose-500 hover:bg-rose-600 text-white border-rose-400 shadow-lg shadow-rose-600/30'
            }`}
            title={micActive ? 'Mute Mic' : 'Unmute Mic'}
          >
            {micActive ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>

          {/* Camera Button */}
          <button
            onClick={() => {
              setCameraActive(!cameraActive);
              showToast(cameraActive ? 'Camera turned off' : 'Camera turned on', 'info');
            }}
            className={`p-3 rounded-2xl border transition-all ${
              cameraActive
                ? 'bg-slate-800/90 hover:bg-slate-700 text-white border-slate-700 shadow-md'
                : 'bg-rose-500 hover:bg-rose-600 text-white border-rose-400 shadow-lg shadow-rose-600/30'
            }`}
            title={cameraActive ? 'Turn Off Video' : 'Turn On Video'}
          >
            {cameraActive ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
          </button>

          {/* Screen Share Button */}
          <button
            onClick={() => {
              setIsScreenSharing(!isScreenSharing);
              showToast(!isScreenSharing ? 'Screen sharing started' : 'Screen sharing stopped', 'info');
            }}
            className={`p-3 rounded-2xl border transition-all ${
              isScreenSharing
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-400 shadow-lg shadow-indigo-600/30'
                : 'bg-slate-800/90 hover:bg-slate-700 text-white border-slate-700'
            }`}
            title={isScreenSharing ? 'Stop Screen Share' : 'Share Screen'}
          >
            <Share2 className="w-5 h-5" />
          </button>

          {/* Emoji Reactions Picker */}
          <div className="relative">
            <button
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-3 rounded-2xl bg-slate-800/90 hover:bg-slate-700 text-white border border-slate-700 transition-colors"
              title="Send Reaction"
            >
              <Smile className="w-5 h-5" />
            </button>

            {showEmojiPicker && (
              <div className="absolute bottom-14 left-1/2 -translate-x-1/2 p-2 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl flex items-center gap-2 z-50">
                {['👍', '❤️', '👏', '🚀', '💡', '🔥'].map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => {
                      sendReaction(emoji);
                      setShowEmojiPicker(false);
                    }}
                    className="text-xl p-1.5 hover:scale-125 transition-transform"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Leave Call Button */}
          <button
            onClick={() => setShowLeaveConfirm(true)}
            className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg shadow-rose-600/30 transition-all hover:scale-102 active:scale-98"
          >
            <PhoneOff className="w-4 h-4" />
            <span className="hidden sm:inline">Leave Call</span>
          </button>

        </div>

        {/* Right Section: Real-Time Translation Selector */}
        <div className="relative">
          <button
            onClick={() => setShowLanguagePicker(!showLanguagePicker)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-white font-medium transition-colors"
          >
            <Globe className="w-4 h-4 text-indigo-400" />
            <div className="text-left">
              <span className="text-[10px] text-slate-400 block leading-tight">Live Translation</span>
              <span className="font-semibold text-indigo-300">
                {SUPPORTED_TRANSLATION_LANGUAGES.find(l => l.code === selectedLanguage)?.label || selectedLanguage}
              </span>
            </div>
          </button>

          {/* Language Selector Dropdown */}
          {showLanguagePicker && (
            <div className="absolute bottom-14 right-0 w-48 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-1.5 z-50 space-y-0.5">
              <div className="px-2.5 py-1 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                Select Translation
              </div>
              {SUPPORTED_TRANSLATION_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                    selectedLanguage === lang.code
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>{lang.label}</span>
                  {selectedLanguage === lang.code && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Leave Call Confirmation Modal */}
      {showLeaveConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-sm rounded-2xl glass-panel bg-slate-900 border border-slate-700 p-6 shadow-2xl text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto">
              <PhoneOff className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">End & Summarize Meeting?</h3>
              <p className="text-xs text-slate-400 mt-1">
                Meet-AI has generated your executive report, attendance verification logs, and action items.
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setShowLeaveConfirm(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-slate-800 transition-colors"
              >
                Stay in Call
              </button>
              <button
                onClick={() => {
                  setShowLeaveConfirm(false);
                  onLeaveMeeting();
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 transition-all"
              >
                View Post-Meeting AI Report
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
