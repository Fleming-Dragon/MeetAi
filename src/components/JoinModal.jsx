import React, { useState } from 'react';
import { X, Video, VideoOff, Mic, MicOff, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

export default function JoinModal({ isOpen, onClose, onJoin }) {
  const [meetingCode, setMeetingCode] = useState('eng-sprint-44');
  const [micEnabled, setMicEnabled] = useState(true);
  const [camEnabled, setCamEnabled] = useState(true);
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(true);

  if (!isOpen) return null;

  const handleJoin = (e) => {
    e.preventDefault();
    if (!meetingCode.trim()) return;
    onJoin(meetingCode);
  };

  const handleRescan = () => {
    setIsScanning(true);
    setScanComplete(false);
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-2xl glass-panel bg-slate-900/90 border border-slate-700/80 shadow-2xl overflow-hidden p-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-base">Join Meeting with Code</h3>
              <p className="text-xs text-slate-400">Enter a secure meeting code or room URL</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video / Audio Preview Box */}
        <div className="my-5 relative rounded-xl overflow-hidden aspect-video bg-slate-950 border border-slate-800 flex items-center justify-center">
          {camEnabled ? (
            <div className="relative w-full h-full">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80" 
                alt="Your preview" 
                className="w-full h-full object-cover"
              />
              {/* Biometric Scanning Overlay */}
              <div className="absolute inset-0 border-2 border-indigo-500/30 rounded-xl pointer-events-none flex flex-col justify-between p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-emerald-500/40 text-[11px] font-medium text-emerald-300">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    {isScanning ? 'Scanning Biometrics...' : 'Biometric ID: Alex Rivera (99.8%)'}
                  </div>
                  <span className="px-2 py-0.5 rounded bg-indigo-900/60 text-indigo-300 text-[10px] font-mono border border-indigo-500/30">
                    1080p HD
                  </span>
                </div>

                {isScanning && (
                  <div className="w-full bg-indigo-500/20 h-0.5 relative overflow-hidden">
                    <div className="w-1/2 h-full bg-indigo-400 animate-pulse"></div>
                  </div>
                )}

                <div className="flex justify-between items-end">
                  <div className="text-[11px] text-slate-300 bg-slate-950/80 px-2 py-1 rounded border border-white/10">
                    Mic: {micEnabled ? 'Active (CrispVoice ON)' : 'Muted'}
                  </div>
                  <button 
                    type="button"
                    onClick={handleRescan}
                    className="text-[10px] text-indigo-300 hover:text-indigo-200 underline bg-black/60 px-2 py-1 rounded"
                  >
                    Re-verify face
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-500 gap-2">
              <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                <VideoOff className="w-7 h-7" />
              </div>
              <span className="text-xs">Camera is switched off</span>
            </div>
          )}

          {/* Quick Pre-Join Controls */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-slate-900/90 backdrop-blur-md p-1.5 rounded-full border border-slate-700/60 shadow-lg">
            <button
              type="button"
              onClick={() => setMicEnabled(!micEnabled)}
              className={`p-2 rounded-full transition-colors ${micEnabled ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'}`}
              title={micEnabled ? 'Mute' : 'Unmute'}
            >
              {micEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setCamEnabled(!camEnabled)}
              className={`p-2 rounded-full transition-colors ${camEnabled ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'}`}
              title={camEnabled ? 'Turn Off Video' : 'Turn On Video'}
            >
              {camEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleJoin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Enter Meeting Code or Short ID
            </label>
            <div className="relative">
              <input
                type="text"
                value={meetingCode}
                onChange={(e) => setMeetingCode(e.target.value)}
                placeholder="e.g. eng-sprint-44"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-mono"
              />
              <span className="absolute right-3 top-2.5 text-xs text-slate-500">
                SSL Secured
              </span>
            </div>
            <div className="flex gap-2 mt-2">
              <span className="text-[11px] text-slate-400">Quick suggestions:</span>
              <button 
                type="button" 
                onClick={() => setMeetingCode('eng-sprint-44')}
                className="text-[11px] text-indigo-400 hover:underline"
              >
                eng-sprint-44
              </button>
              <span className="text-slate-600">•</span>
              <button 
                type="button" 
                onClick={() => setMeetingCode('fin-gpu-sync')}
                className="text-[11px] text-indigo-400 hover:underline"
              >
                fin-gpu-sync
              </button>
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
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all shadow-lg shadow-indigo-600/30"
            >
              Join Call Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
