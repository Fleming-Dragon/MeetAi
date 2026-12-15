import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Video, 
  Calendar, 
  Hash, 
  Search, 
  Sparkles, 
  Clock, 
  Users, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp, 
  FileText, 
  ExternalLink,
  Filter,
  CheckSquare,
  MessageSquare,
  Mic,
  Sliders,
  ChevronRight,
  Radio
} from 'lucide-react';
import { PAST_MEETINGS, UPCOMING_MEETINGS, PLATFORM_STATS } from '../mock/meetingData';

export default function DashboardView({ 
  onStartInstantMeeting, 
  onOpenJoinModal, 
  onOpenScheduleModal, 
  onSelectMeetingForReport 
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeFilterSnippet, setActiveFilterSnippet] = useState(null);

  const categories = ['All', 'Engineering', 'Finance & Infra', 'Design & UX', 'Security'];

  // Smart suggestions
  const quickQueryPills = [
    'action items from Q4 sync',
    'budget decisions',
    'OffscreenCanvas latency',
    'facial recognition biometric',
    'WebAssembly SIMD'
  ];

  // Semantic Search logic
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];

    const q = searchQuery.toLowerCase();
    const results = [];

    PAST_MEETINGS.forEach((meeting) => {
      // Check in title & summary
      const matchInTitle = meeting.title.toLowerCase().includes(q);
      const matchInSummary = meeting.summary.toLowerCase().includes(q);

      // Check in transcript snippets
      const matchingSnippets = meeting.transcriptSnippets.filter(snip => 
        snip.text.toLowerCase().includes(q) || snip.speaker.toLowerCase().includes(q)
      );

      if (matchInTitle || matchInSummary || matchingSnippets.length > 0) {
        results.push({
          meeting,
          matchedSnippets: matchingSnippets.length > 0 
            ? matchingSnippets 
            : [{ text: meeting.summary, speaker: 'AI Executive Summary', time: meeting.duration }],
          relevance: matchInTitle ? 'High Match' : 'Contextual Match'
        });
      }
    });

    return results;
  }, [searchQuery]);

  // AI Synthesis for search
  const aiSynthesisAnswer = useMemo(() => {
    if (!searchQuery.trim() || searchResults.length === 0) return null;
    const q = searchQuery.toLowerCase();

    if (q.includes('budget')) {
      return "Meet-AI Synthesized Answer: Approved $42,000 monthly H100 GPU cluster reserve on Kubernetes. Pruned idle spot instances to save 31% on overnight batch embeddings.";
    }
    if (q.includes('action item') || q.includes('q4')) {
      return "Meet-AI Synthesized Answer: Found 4 action items across Q4 syncs, including dual-language floating subtitle overlay (Priya), SIMD benchmarks (Sofia), and automated CSV attendance export (David).";
    }
    if (q.includes('latency') || q.includes('offscreen')) {
      return "Meet-AI Synthesized Answer: Frontend canvas pipeline migrated to OffscreenCanvas, slashing client render latency from 64ms to 18ms. Edge TURN relay overhead reduced by 24%.";
    }
    if (q.includes('facial') || q.includes('biometric')) {
      return "Meet-AI Synthesized Answer: Biometric face-recognition vectors are salted, SHA-256 encrypted, and zero-knowledge hashed before storage in HSM enclave for SOC2 Type II compliance.";
    }

    return `Found ${searchResults.length} matching meeting records with timestamped transcript references.`;
  }, [searchQuery, searchResults]);

  // Filtered meeting cards
  const filteredMeetings = useMemo(() => {
    if (selectedCategory === 'All') return PAST_MEETINGS;
    return PAST_MEETINGS.filter(m => m.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Hero / Quick Action Section */}
      <div className="relative rounded-3xl overflow-hidden glass-panel border border-slate-800 p-6 sm:p-8 bg-gradient-to-br from-slate-900/90 via-slate-950/80 to-indigo-950/40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>AI-Powered Meeting OS • v2.6 Enterprise</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome back, <span className="bg-gradient-to-r from-indigo-300 via-white to-violet-300 bg-clip-text text-transparent">Alex</span>
            </h1>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Conduct high-fidelity WebRTC video meetings with real-time speech translation, biometric face-attendance tracking, and instant executive intelligence.
            </p>
          </div>

          {/* Quick Platform Metrics Capsule */}
          <div className="flex items-center gap-3 bg-slate-900/70 p-3 rounded-2xl border border-slate-800/80 backdrop-blur-md">
            <div className="px-3 py-1.5 text-center border-r border-slate-800">
              <div className="text-lg font-bold text-indigo-400">{PLATFORM_STATS.totalHoursSaved}</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">Hours Saved</div>
            </div>
            <div className="px-3 py-1.5 text-center border-r border-slate-800">
              <div className="text-lg font-bold text-emerald-400">{PLATFORM_STATS.biometricVerificationAccuracy}</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">Face Accuracy</div>
            </div>
            <div className="px-3 py-1.5 text-center">
              <div className="text-lg font-bold text-violet-400">{PLATFORM_STATS.actionItemsCompleted}</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">Action Completed</div>
            </div>
          </div>
        </div>

        {/* Quick Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Card 1: New Instant Meeting */}
          <button
            onClick={onStartInstantMeeting}
            className="group relative flex flex-col justify-between p-5 rounded-2xl bg-gradient-to-br from-indigo-600/90 to-indigo-800/80 hover:from-indigo-500 hover:to-indigo-700 text-white text-left shadow-xl shadow-indigo-900/30 transition-all duration-200 hover:-translate-y-1 hover:shadow-indigo-600/30 border border-indigo-400/30"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <Video className="w-6 h-6" />
              </div>
              <span className="flex items-center gap-1 text-[11px] font-semibold bg-white/20 px-2 py-0.5 rounded-full backdrop-blur-sm">
                1-Click Launch
              </span>
            </div>
            <div>
              <h3 className="font-bold text-base text-white">New Instant Meeting</h3>
              <p className="text-xs text-indigo-100/80 mt-1">
                Start a call right now with simulated team & AI co-pilot
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-white/90 group-hover:gap-2.5 transition-all">
              <span>Start Conference Room</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* Card 2: Join with Code */}
          <button
            onClick={onOpenJoinModal}
            className="group flex flex-col justify-between p-5 rounded-2xl glass-card bg-slate-900/80 hover:bg-slate-800/90 text-left border border-slate-700/80 shadow-lg transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/50"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                <Hash className="w-6 h-6" />
              </div>
              <span className="text-[11px] text-slate-400 bg-slate-800/60 px-2 py-0.5 rounded-full border border-slate-700">
                Audio/Video Check
              </span>
            </div>
            <div>
              <h3 className="font-bold text-base text-white group-hover:text-indigo-300 transition-colors">
                Join with Code
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Enter room code, calibrate facial biometrics & test microphone
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-indigo-400 group-hover:gap-2.5 transition-all">
              <span>Enter Room Code</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* Card 3: Schedule Meeting */}
          <button
            onClick={onOpenScheduleModal}
            className="group flex flex-col justify-between p-5 rounded-2xl glass-card bg-slate-900/80 hover:bg-slate-800/90 text-left border border-slate-700/80 shadow-lg transition-all duration-200 hover:-translate-y-1 hover:border-violet-500/50"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 group-hover:scale-110 transition-transform">
                <Calendar className="w-6 h-6" />
              </div>
              <span className="text-[11px] text-slate-400 bg-slate-800/60 px-2 py-0.5 rounded-full border border-slate-700">
                Smart Agenda
              </span>
            </div>
            <div>
              <h3 className="font-bold text-base text-white group-hover:text-violet-300 transition-colors">
                Schedule Meeting
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Plan ahead with automated agenda extraction and calendar sync
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-violet-400 group-hover:gap-2.5 transition-all">
              <span>Configure AI Features</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

        </div>
      </div>

      {/* Semantic Smart Search Hub */}
      <div className="rounded-3xl glass-panel bg-slate-900/60 border border-slate-800/80 p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-bold text-white tracking-tight">
              Semantic Smart Search Hub
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Searches across audio transcripts, decisions, and action items
          </span>
        </div>

        {/* Search Bar Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
            <Search className="w-5 h-5 text-indigo-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Ask or search: e.g. 'action items from Q4 sync', 'budget decisions', 'OffscreenCanvas'..."
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-slate-950/90 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-xs text-slate-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        {/* Suggestion Chips */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <span className="text-slate-400 font-medium">Try searching:</span>
          {quickQueryPills.map((pill) => (
            <button
              key={pill}
              onClick={() => setSearchQuery(pill)}
              className={`px-3 py-1 rounded-full border transition-all text-xs font-medium ${
                searchQuery === pill
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                  : 'bg-slate-900 text-slate-300 border-slate-700/80 hover:border-indigo-500/40 hover:text-white'
              }`}
            >
              "{pill}"
            </button>
          ))}
        </div>

        {/* Search Results / Synthesis Display */}
        {searchQuery.trim() && (
          <div className="mt-4 space-y-3 pt-3 border-t border-slate-800">
            {aiSynthesisAnswer && (
              <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-950/60 to-violet-950/60 border border-indigo-500/30 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5 animate-pulse" />
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                    AI Semantic Synthesis
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                    {aiSynthesisAnswer}
                  </p>
                </div>
              </div>
            )}

            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider pt-2">
              Matching Transcript Snippets ({searchResults.length})
            </div>

            {searchResults.length === 0 ? (
              <div className="text-center py-6 text-slate-500 text-sm">
                No matching transcripts found for "{searchQuery}". Try "budget", "action items", or "WebRTC".
              </div>
            ) : (
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {searchResults.map((res, idx) => (
                  <div 
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-indigo-500/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-white text-xs sm:text-sm">
                          {res.meeting.title}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                          {res.meeting.date}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono">
                          {res.relevance}
                        </span>
                      </div>
                      
                      {res.matchedSnippets.map((snip, sIdx) => (
                        <div key={sIdx} className="text-xs text-slate-300 pl-2.5 border-l-2 border-indigo-500/60">
                          <span className="font-semibold text-indigo-300">{snip.speaker}: </span>
                          <span className="italic">"{snip.text}"</span>
                          <span className="text-[10px] text-slate-500 ml-2">({snip.time})</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => onSelectMeetingForReport(res.meeting)}
                      className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 hover:text-white text-xs font-medium border border-indigo-500/30 transition-all"
                    >
                      <span>View Full Report</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Grid: Meeting History & Upcoming Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Meeting History & Analytics */}
        <div className="lg:col-span-2 space-y-4">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Meeting History & Intelligence
              </h2>
              <p className="text-xs text-slate-400">
                Past recorded sessions with biometric verification logs & AI action items
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Cards List */}
          <div className="space-y-4">
            {filteredMeetings.map((meeting) => (
              <div 
                key={meeting.id}
                className="group relative rounded-2xl glass-card bg-slate-900/75 border border-slate-800/90 p-5 hover:border-indigo-500/40 hover:bg-slate-900 transition-all duration-200 shadow-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50"></span>
                    <h3 className="font-bold text-base text-white group-hover:text-indigo-300 transition-colors">
                      {meeting.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
                      {meeting.category}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {meeting.sentimentScore}
                    </span>
                  </div>
                </div>

                {/* Metadata Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span>{meeting.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Users className="w-4 h-4 text-slate-500" />
                    <span>{meeting.participantCount} Attendees</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400 col-span-2 sm:col-span-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-medium">{meeting.verifiedBadge}</span>
                  </div>
                </div>

                {/* AI Executive TL;DR Snippet */}
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 mb-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-400 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Executive Summary</span>
                  </div>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {meeting.summary}
                  </p>
                </div>

                {/* Bottom Row / Links */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1 font-medium text-indigo-300">
                      <CheckSquare className="w-3.5 h-3.5 text-indigo-400" />
                      {meeting.actionItemsCount} Action Items
                    </span>
                    <span>•</span>
                    <span>{meeting.decisionsCount} Key Decisions</span>
                  </div>

                  <button
                    onClick={() => onSelectMeetingForReport(meeting)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white text-xs font-semibold border border-indigo-500/30 transition-all group-hover:scale-105"
                  >
                    <span>View Summaries & Reports</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* Right 1 Col: Upcoming Meetings & Live System Radar */}
        <div className="space-y-6">
          
          {/* Upcoming Card */}
          <div className="rounded-3xl glass-panel bg-slate-900/70 border border-slate-800 p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-400" />
                <h3 className="font-bold text-sm text-white">Upcoming Meetings</h3>
              </div>
              <button 
                onClick={onOpenScheduleModal}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
              >
                + Schedule
              </button>
            </div>

            <div className="space-y-3">
              {UPCOMING_MEETINGS.map((item) => (
                <div 
                  key={item.id}
                  className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 hover:border-slate-700 transition-colors space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-semibold text-xs text-white">
                      {item.title}
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 font-mono shrink-0">
                      {item.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>{item.time}</span>
                  </div>

                  <div className="text-[11px] text-slate-400 line-clamp-1">
                    Invitees: {item.participants.join(', ')}
                  </div>

                  <button
                    onClick={onStartInstantMeeting}
                    className="w-full mt-1 py-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white text-xs font-medium transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Join Room</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* AI Feature Spotlight */}
          <div className="rounded-3xl glass-panel bg-gradient-to-br from-indigo-950/50 to-slate-900/90 border border-indigo-500/20 p-5 space-y-3.5">
            <div className="flex items-center gap-2 text-indigo-400">
              <Sparkles className="w-4 h-4" />
              <h4 className="font-bold text-xs uppercase tracking-wider text-white">
                Live Face Recognition Attendance
              </h4>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Every participant joining Meet-AI has their biometric feature vector matched against registered organization credentials within 250ms with 99.8% precision.
            </p>

            <div className="space-y-2 pt-1 text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span>Encrypted Hashing</span>
                <span className="text-emerald-400 font-mono">SHA-256 HSM</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>False Acceptance Rate</span>
                <span className="text-emerald-400 font-mono">&lt; 0.001%</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Compliance Audit</span>
                <span className="text-emerald-400 font-mono">SOC2 Type II</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
