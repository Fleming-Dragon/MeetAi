import React, { useState } from 'react';
import { X, Calendar, Clock, Users, Sparkles, Check, Copy } from 'lucide-react';

export default function ScheduleModal({ isOpen, onClose, onSchedule }) {
  const [title, setTitle] = useState('Q4 Product Roadmap & AI Engine Review');
  const [date, setDate] = useState('2026-11-18');
  const [time, setTime] = useState('14:00');
  const [duration, setDuration] = useState('45');
  const [invitees, setInvitees] = useState('priya@meetai.io, marcus@meetai.io, elena@meetai.io');
  
  // AI Settings
  const [aiAttendance, setAiAttendance] = useState(true);
  const [aiNoise, setAiNoise] = useState(true);
  const [aiTranslation, setAiTranslation] = useState(true);
  const [aiSummary, setAiSummary] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;

    const newMeeting = {
      id: `sched-${Date.now()}`,
      title,
      code: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 16),
      time: `${date} at ${time}`,
      duration: `${duration}m`,
      participants: invitees.split(',').map(s => s.trim()),
      category: 'Scheduled Sync',
      aiFeatures: { aiAttendance, aiNoise, aiTranslation, aiSummary }
    };

    onSchedule(newMeeting);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-2xl glass-panel bg-slate-900/95 border border-slate-700 shadow-2xl overflow-hidden p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-violet-600/20 border border-violet-500/40 flex items-center justify-center text-violet-400">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-base">Schedule Smart AI Meeting</h3>
              <p className="text-xs text-slate-400">Pre-configure AI speech models & biometric attendance</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Meeting Topic</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Start Time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Duration</label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
              >
                <option value="15">15 mins</option>
                <option value="30">30 mins</option>
                <option value="45">45 mins</option>
                <option value="60">60 mins</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Invite Participants (Emails)</label>
            <textarea
              rows="2"
              value={invitees}
              onChange={(e) => setInvitees(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500 resize-none font-mono"
            />
          </div>

          {/* AI Capabilities Toggles */}
          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-indigo-500/20 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300 pb-1 border-b border-slate-800">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              Meet-AI Intelligent Services Enabled for Call
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
                <input 
                  type="checkbox" 
                  checked={aiAttendance} 
                  onChange={(e) => setAiAttendance(e.target.checked)} 
                  className="rounded text-indigo-600 focus:ring-0 bg-slate-800 border-slate-700"
                />
                <span>Face Biometrics Log</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
                <input 
                  type="checkbox" 
                  checked={aiNoise} 
                  onChange={(e) => setAiNoise(e.target.checked)} 
                  className="rounded text-indigo-600 focus:ring-0 bg-slate-800 border-slate-700"
                />
                <span>ONNX Noise Suppress</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
                <input 
                  type="checkbox" 
                  checked={aiTranslation} 
                  onChange={(e) => setAiTranslation(e.target.checked)} 
                  className="rounded text-indigo-600 focus:ring-0 bg-slate-800 border-slate-700"
                />
                <span>Multi-lang Translation</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
                <input 
                  type="checkbox" 
                  checked={aiSummary} 
                  onChange={(e) => setAiSummary(e.target.checked)} 
                  className="rounded text-indigo-600 focus:ring-0 bg-slate-800 border-slate-700"
                />
                <span>Auto-Exec Summary</span>
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-all shadow-lg shadow-violet-600/30"
            >
              Schedule & Send Invites
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
