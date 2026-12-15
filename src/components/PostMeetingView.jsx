import React, { useState } from 'react';
import { 
  FileText, 
  Sparkles, 
  CheckSquare, 
  ShieldCheck, 
  Clock, 
  Users, 
  Download, 
  Share2, 
  Copy, 
  Search, 
  Play, 
  Pause, 
  MessageSquare, 
  Send, 
  ChevronRight, 
  CheckCircle2, 
  TrendingUp, 
  ArrowLeft,
  Volume2,
  Calendar,
  ExternalLink,
  Award
} from 'lucide-react';
import { PAST_MEETINGS, LIVE_SCRIPT_FEED, INITIAL_ACTION_ITEMS, INITIAL_KEY_POINTS } from '../mock/meetingData';

export default function PostMeetingView({ meeting, onBackToHub, onReturnToLive, showToast }) {
  // Default to Sprint 44 if meeting is null
  const currentMeeting = meeting || PAST_MEETINGS[0];

  const [activeTab, setActiveTab] = useState('summary'); // 'summary' | 'actions' | 'analytics' | 'transcript'
  const [transcriptSearch, setTranscriptSearch] = useState('');
  const [playingTimestamp, setPlayingTimestamp] = useState(null);
  const [actionItems, setActionItems] = useState(INITIAL_ACTION_ITEMS);
  const [actionFilter, setActionFilter] = useState('all'); // 'all' | 'pending' | 'completed'

  // AI Chat Assistant
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiChatHistory, setAiChatHistory] = useState([
    {
      sender: 'ai',
      text: "Hello Alex! I've analyzed all 48 minutes of Sprint 44 Architecture Sync. Ask me anything about engineering decisions, budget, or action items."
    }
  ]);
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Toggle action item
  const toggleAction = (id) => {
    setActionItems(prev => prev.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
    showToast('Action item updated', 'info');
  };

  // Filtered action items
  const filteredActions = actionItems.filter(item => {
    if (actionFilter === 'pending') return !item.completed;
    if (actionFilter === 'completed') return item.completed;
    return true;
  });

  // Simulated Ask AI responses
  const handleAskAi = (queryText) => {
    const q = (queryText || aiQuestion).trim();
    if (!q) return;

    // Add user question
    const updatedHistory = [...aiChatHistory, { sender: 'user', text: q }];
    setAiChatHistory(updatedHistory);
    setAiQuestion('');
    setIsAiThinking(true);

    setTimeout(() => {
      let answer = "";
      const lowerQ = q.toLowerCase();

      if (lowerQ.includes('priya') || lowerQ.includes('rendering') || lowerQ.includes('canvas')) {
        answer = "Priya Sharma presented the migration to OffscreenCanvas, which slashed client-side rendering latency from 64ms down to 18ms (-72%). She is also slated to roll out the multi-language floating subtitle overlay by Nov 19.";
      } else if (lowerQ.includes('budget') || lowerQ.includes('gpu') || lowerQ.includes('cost')) {
        answer = "In yesterday's sync, Elena approved the $42,000 monthly H100 cluster allocation on Kubernetes. Spot instance pruning saved 31% on nightly batch runs.";
      } else if (lowerQ.includes('security') || lowerQ.includes('biometric') || lowerQ.includes('face') || lowerQ.includes('csv')) {
        answer = "David Chen confirmed that all facial recognition biometric vectors are salted, SHA-256 encrypted, and zero-knowledge hashed for SOC2 Type II compliance. He will deliver the automated CSV export endpoint by Thursday.";
      } else if (lowerQ.includes('noise') || lowerQ.includes('sofia') || lowerQ.includes('wasm')) {
        answer = "Dr. Sofia Morales benchmarked the ONNX deep-filter model running in WebAssembly SIMD with 4.2ms inference latency, achieving 98.4% ambient suppression of keyboards, sirens, and background clutter.";
      } else {
        answer = `Based on the transcript: The team unanimously approved the WebRTC low-latency architecture optimizations and SOC2 biometric audit plan. 4 action items were logged with high priority.`;
      }

      setAiChatHistory([...updatedHistory, { sender: 'ai', text: answer }]);
      setIsAiThinking(false);
    }, 800);
  };

  // Click timestamp playback
  const handlePlayTimestamp = (timeString) => {
    setPlayingTimestamp(timeString);
    showToast(`Simulating audio playback at ${timeString}...`, 'info');
    setTimeout(() => {
      setPlayingTimestamp(null);
    }, 4000);
  };

  // Copy Summary
  const handleCopySummary = () => {
    navigator.clipboard?.writeText(currentMeeting.summary);
    showToast('Executive summary copied to clipboard!', 'success');
  };

  // Filtered transcript
  const filteredTranscript = LIVE_SCRIPT_FEED.filter(line => {
    if (!transcriptSearch.trim()) return true;
    const q = transcriptSearch.toLowerCase();
    return line.text.toLowerCase().includes(q) || line.speaker.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      
      {/* Top Breadcrumb & Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl glass-panel bg-slate-900/80 border border-slate-800">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHub}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="Return to Hub"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                POST-MEETING INTELLIGENCE
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {currentMeeting.date}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1">
              {currentMeeting.title}
            </h1>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleCopySummary}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Brief</span>
          </button>

          <button
            onClick={() => showToast('Syncing executive report to Notion workspace & Slack #eng-announcements...', 'success')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Sync to Slack/Notion</span>
          </button>

          <button
            onClick={() => showToast('Generating printable PDF executive brief...', 'success')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 transition-all hover:scale-102"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Executive PDF</span>
          </button>
        </div>
      </div>

      {/* Highlights Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl glass-card bg-slate-900/70 border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span>Total Duration</span>
          </div>
          <div className="text-xl font-bold text-white mt-1">{currentMeeting.duration}</div>
          <div className="text-[10px] text-slate-500">10:00 AM – 10:48 AM</div>
        </div>

        <div className="p-4 rounded-2xl glass-card bg-slate-900/70 border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Biometric Attendance</span>
          </div>
          <div className="text-xl font-bold text-emerald-400 mt-1">{currentMeeting.attendanceRate}</div>
          <div className="text-[10px] text-emerald-300/80">6/6 Face-ID Verified</div>
        </div>

        <div className="p-4 rounded-2xl glass-card bg-slate-900/70 border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <CheckSquare className="w-3.5 h-3.5 text-violet-400" />
            <span>Action Items</span>
          </div>
          <div className="text-xl font-bold text-violet-400 mt-1">{actionItems.length} Logged</div>
          <div className="text-[10px] text-slate-500">{actionItems.filter(a => a.completed).length} Completed</div>
        </div>

        <div className="p-4 rounded-2xl glass-card bg-slate-900/70 border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
            <span>Overall Sentiment</span>
          </div>
          <div className="text-xl font-bold text-amber-400 mt-1">{currentMeeting.sentimentScore || '94% Positive'}</div>
          <div className="text-[10px] text-slate-500">Strong Engineering Alignment</div>
        </div>
      </div>

      {/* Main Content Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        {[
          { id: 'summary', label: 'Executive Summary & Decisions', icon: Sparkles },
          { id: 'actions', label: `Action Items (${actionItems.length})`, icon: CheckSquare },
          { id: 'analytics', label: 'Attendance & Speaking Analytics', icon: TrendingUp },
          { id: 'transcript', label: 'Full Searchable Transcript', icon: FileText }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Executive Summary & Key Decisions */}
      {activeTab === 'summary' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left 2 Cols: Summary & Key Decisions */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Auto-generated Summary Card */}
            <div className="p-6 rounded-3xl glass-panel bg-slate-900/80 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-white">Executive TL;DR Summary</h3>
                    <p className="text-[11px] text-slate-400">Synthesized by Meet-AI Large Language Engine</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                  Confidence: 99.4%
                </span>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed font-sans bg-slate-950/70 p-4 rounded-xl border border-slate-800/80">
                {currentMeeting.summary}
              </p>

              {/* Bulleted Highlights */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Key Strategic Takeaways
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Client Rendering:</strong> OffscreenCanvas replaced legacy canvas, achieving a 72% drop in UI render latency from 64ms down to 18ms.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Edge TURN Relays:</strong> Re-routing European and Asian traffic through Frankfurt and Tokyo points of presence saved 24% relay overhead.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>SOC2 Biometric Compliance:</strong> Face recognition vectors are salted, SHA-256 encrypted, and zero-knowledge hashed; automated CSV export is slated for Thursday.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>ONNX Deep Filter:</strong> Noise suppression runs in WebAssembly SIMD with 4.2ms inference latency and 98.4% ambient sound rejection.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Extracted Key Decisions List */}
            <div className="p-6 rounded-3xl glass-panel bg-slate-900/80 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-violet-400" />
                  <h3 className="font-bold text-base text-white">Extracted Key Decisions</h3>
                </div>
                <span className="text-xs text-slate-400">4 Decisions Ratified</span>
              </div>

              <div className="space-y-3">
                {INITIAL_KEY_POINTS.map((decision) => (
                  <div key={decision.id} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-violet-500/20 text-violet-300">
                          {decision.badge}
                        </span>
                        <span className="text-xs font-semibold text-white">{decision.category}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {decision.text}
                      </p>
                      <div className="text-[11px] text-slate-400">
                        Proposed by <span className="text-indigo-300 font-medium">{decision.speaker}</span> at {decision.timestamp}
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-medium border border-emerald-500/30 shrink-0">
                      Approved
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right 1 Col: Interactive "Ask AI About This Meeting" */}
          <div className="space-y-6">
            <div className="p-5 rounded-3xl glass-panel bg-slate-900/90 border border-indigo-500/30 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <h3 className="font-bold text-sm text-white">Ask AI About This Meeting</h3>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono">
                  Context: 48m Audio
                </span>
              </div>

              {/* Chat Messages */}
              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {aiChatHistory.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`p-3 rounded-2xl text-xs max-w-[90%] leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-indigo-600 text-white rounded-br-none'
                          : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {isAiThinking && (
                  <div className="flex items-center gap-2 text-xs text-indigo-300 bg-slate-950 p-2.5 rounded-xl border border-indigo-500/20">
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                    <span>Meet-AI is querying transcript memory...</span>
                  </div>
                )}
              </div>

              {/* Suggested Questions */}
              <div className="space-y-1.5 pt-2 border-t border-slate-800">
                <span className="text-[11px] text-slate-400">Quick inquiries:</span>
                <div className="flex flex-col gap-1.5">
                  {[
                    "What did Priya report about canvas rendering?",
                    "What was decided about biometric CSV export?",
                    "What are the ONNX noise reduction stats?"
                  ].map((chip) => (
                    <button
                      key={chip}
                      onClick={() => handleAskAi(chip)}
                      className="text-left text-xs p-2 rounded-lg bg-slate-950 hover:bg-indigo-950/60 text-slate-300 hover:text-white border border-slate-800 hover:border-indigo-500/40 transition-colors"
                    >
                      "{chip}"
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Box */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAskAi();
                }}
                className="relative pt-2"
              >
                <input
                  type="text"
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  placeholder="Ask any question about this call..."
                  className="w-full pl-3 pr-9 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  disabled={!aiQuestion.trim()}
                  className="absolute right-2 top-4 p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white transition-colors"
                >
                  <Send className="w-3 h-3" />
                </button>
              </form>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: Action Items Matrix */}
      {activeTab === 'actions' && (
        <div className="p-6 rounded-3xl glass-panel bg-slate-900/80 border border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <h3 className="font-bold text-lg text-white">Extracted Action Items Matrix</h3>
              <p className="text-xs text-slate-400">Auto-detected commitments with assigned owners and due dates</p>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              <button
                onClick={() => setActionFilter('all')}
                className={`px-3 py-1 rounded-lg transition-colors ${actionFilter === 'all' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                All ({actionItems.length})
              </button>
              <button
                onClick={() => setActionFilter('pending')}
                className={`px-3 py-1 rounded-lg transition-colors ${actionFilter === 'pending' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Pending ({actionItems.filter(a => !a.completed).length})
              </button>
              <button
                onClick={() => setActionFilter('completed')}
                className={`px-3 py-1 rounded-lg transition-colors ${actionFilter === 'completed' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Completed ({actionItems.filter(a => a.completed).length})
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {filteredActions.map((item) => (
              <div
                key={item.id}
                className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  item.completed 
                    ? 'bg-slate-950/40 border-slate-800/60 opacity-60' 
                    : 'bg-slate-950/90 border-slate-800 hover:border-indigo-500/50'
                }`}
              >
                <div className="flex items-start gap-3 flex-1">
                  <button
                    onClick={() => toggleAction(item.id)}
                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                      item.completed 
                        ? 'bg-emerald-600 border-emerald-500 text-white' 
                        : 'border-slate-600 hover:border-indigo-400'
                    }`}
                  >
                    {item.completed && <CheckSquare className="w-3.5 h-3.5" />}
                  </button>

                  <div className="space-y-1">
                    <h4 className={`text-sm font-medium ${item.completed ? 'line-through text-slate-500' : 'text-white'}`}>
                      {item.task}
                    </h4>
                    <span className="text-[11px] text-slate-500">
                      Logged from dialogue at {item.timestamp}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <img src={item.assigneeAvatar} alt={item.assignee} className="w-5 h-5 rounded-full object-cover" />
                    <span className="font-medium text-slate-300">{item.assignee}</span>
                  </div>

                  <div className="text-slate-400 font-mono">
                    Due: {item.dueDate}
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                    item.priority === 'Urgent' 
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' 
                      : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                  }`}>
                    {item.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Attendance & Speaking Analytics */}
      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Speaking Time Distribution */}
          <div className="p-6 rounded-3xl glass-panel bg-slate-900/80 border border-slate-800 space-y-5">
            <div>
              <h3 className="font-bold text-base text-white">Participant Speaking Distribution</h3>
              <p className="text-xs text-slate-400">Total vocal contribution breakdown during 48 min session</p>
            </div>

            <div className="space-y-3.5">
              {[
                { name: 'Priya Sharma', role: 'Frontend Lead', percent: 34, color: 'from-violet-500 to-indigo-500' },
                { name: 'Marcus Vance', role: 'Systems Architect', percent: 22, color: 'from-indigo-500 to-blue-500' },
                { name: 'Elena Rostova', role: 'Product Manager', percent: 18, color: 'from-pink-500 to-rose-500' },
                { name: 'Alex Rivera (You)', role: 'Host', percent: 12, color: 'from-emerald-500 to-teal-500' },
                { name: 'David Chen', role: 'Infra Lead', percent: 10, color: 'from-amber-500 to-orange-500' },
                { name: 'Dr. Sofia Morales', role: 'AI Lead', percent: 4, color: 'from-cyan-500 to-blue-500' },
              ].map((speaker) => (
                <div key={speaker.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-white">{speaker.name}</span>
                    <span className="font-mono text-slate-400 font-semibold">{speaker.percent}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div 
                      className={`h-full rounded-full bg-gradient-to-r ${speaker.color}`}
                      style={{ width: `${speaker.percent}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Biometric Verification & Attention Breakdown */}
          <div className="p-6 rounded-3xl glass-panel bg-slate-900/80 border border-slate-800 space-y-5">
            <div>
              <h3 className="font-bold text-base text-white">Biometric Face ID Verification Log</h3>
              <p className="text-xs text-slate-400">SOC2 Type II Tamper-proof audit checklist</p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-2">
              <div className="flex items-center justify-between text-emerald-300 text-xs font-semibold">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>All 6 Attendees Verified</span>
                </span>
                <span className="font-mono">100.0% Pass Rate</span>
              </div>
              <p className="text-xs text-slate-300">
                Zero anomalies or spoofing attempts flagged. Biometric confidence averaged 99.42% across all video streams.
              </p>
            </div>

            <div className="space-y-2.5">
              {[
                { name: 'Alex Rivera', time: '10:00:12 AM', score: '99.8%', status: 'Verified' },
                { name: 'Priya Sharma', time: '10:00:45 AM', score: '99.6%', status: 'Verified' },
                { name: 'Marcus Vance', time: '10:01:10 AM', score: '99.2%', status: 'Verified' },
                { name: 'Elena Rostova', time: '10:01:34 AM', score: '99.4%', status: 'Verified' },
                { name: 'David Chen', time: '10:02:05 AM', score: '98.9%', status: 'Verified' },
                { name: 'Dr. Sofia Morales', time: '10:02:40 AM', score: '99.1%', status: 'Verified' },
              ].map((v) => (
                <div key={v.name} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-xs">
                  <span className="font-medium text-white">{v.name}</span>
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="font-mono text-[11px]">{v.time}</span>
                    <span className="font-mono text-emerald-400 font-semibold">{v.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 4: Full Searchable Transcript with Clickable Timestamps */}
      {activeTab === 'transcript' && (
        <div className="p-6 rounded-3xl glass-panel bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-base text-white">Full Searchable Audio Transcript</h3>
              <p className="text-xs text-slate-400">Click any timestamp to simulate audio playback</p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
              <input
                type="text"
                value={transcriptSearch}
                onChange={(e) => setTranscriptSearch(e.target.value)}
                placeholder="Search transcript phrases..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Playing Audio Simulated Scrub Bar */}
          {playingTimestamp && (
            <div className="p-3 rounded-xl bg-indigo-950/70 border border-indigo-500/40 flex items-center justify-between text-xs animate-fadeIn">
              <div className="flex items-center gap-2 text-indigo-300">
                <Volume2 className="w-4 h-4 text-indigo-400 animate-pulse" />
                <span>Playing Audio Clip at <strong>{playingTimestamp}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-400 animate-pulse w-2/3"></div>
                </div>
                <button 
                  onClick={() => setPlayingTimestamp(null)}
                  className="text-slate-400 hover:text-white"
                >
                  Stop
                </button>
              </div>
            </div>
          )}

          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {filteredTranscript.map((line) => (
              <div 
                key={line.id}
                className={`p-4 rounded-2xl border transition-colors ${
                  playingTimestamp === line.timestamp
                    ? 'bg-indigo-950/60 border-indigo-500'
                    : 'bg-slate-950/80 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-white">{line.speaker}</span>
                    {line.isKeyDecision && (
                      <span className="px-2 py-0.5 rounded text-[9px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                        KEY DECISION
                      </span>
                    )}
                  </div>

                  {/* Clickable Timestamp */}
                  <button
                    onClick={() => handlePlayTimestamp(line.timestamp)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-indigo-600 text-slate-400 hover:text-white text-[11px] font-mono transition-colors"
                    title="Click to play audio at this timestamp"
                  >
                    <Play className="w-3 h-3 text-indigo-400 group-hover:text-white" />
                    <span>{line.timestamp}</span>
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {line.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
