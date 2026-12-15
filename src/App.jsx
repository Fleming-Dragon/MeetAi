import React, { useState } from 'react';
import Navbar from './components/Navbar';
import DashboardView from './components/DashboardView';
import LiveRoomView from './components/LiveRoomView';
import PostMeetingView from './components/PostMeetingView';
import JoinModal from './components/JoinModal';
import ScheduleModal from './components/ScheduleModal';
import Toast from './components/Toast';
import { PAST_MEETINGS } from './mock/meetingData';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' | 'live-room' | 'post-meeting'
  const [selectedMeeting, setSelectedMeeting] = useState(PAST_MEETINGS[0]);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3800);
  };

  // Launch instant meeting
  const handleStartInstantMeeting = () => {
    setCurrentView('live-room');
    showToast('Instant meeting launched! Connected with 5 teammates & AI Co-Pilot.', 'success');
  };

  // Join meeting with code
  const handleJoinWithCode = (code) => {
    setIsJoinModalOpen(false);
    setCurrentView('live-room');
    showToast(`Joined meeting "${code}" successfully! Biometric ID verified.`, 'success');
  };

  // Schedule meeting
  const handleScheduleMeeting = (meetingData) => {
    setIsScheduleModalOpen(false);
    showToast(`Meeting "${meetingData.title}" scheduled! Invite links dispatched.`, 'success');
  };

  // Select past meeting for executive report
  const handleSelectMeetingForReport = (meeting) => {
    setSelectedMeeting(meeting);
    setCurrentView('post-meeting');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Leaving live call transitions to Post-Meeting Report
  const handleLeaveMeeting = () => {
    setSelectedMeeting(PAST_MEETINGS[0]);
    setCurrentView('post-meeting');
    showToast('Meeting ended. AI Executive Brief & Biometric Logs generated!', 'success');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Top Navigation Bar */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        onNewInstantMeeting={handleStartInstantMeeting}
        isInCall={currentView === 'live-room'}
      />

      {/* Main Workspace View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentView === 'dashboard' && (
          <DashboardView
            onStartInstantMeeting={handleStartInstantMeeting}
            onOpenJoinModal={() => setIsJoinModalOpen(true)}
            onOpenScheduleModal={() => setIsScheduleModalOpen(true)}
            onSelectMeetingForReport={handleSelectMeetingForReport}
          />
        )}

        {currentView === 'live-room' && (
          <LiveRoomView
            onLeaveMeeting={handleLeaveMeeting}
            showToast={showToast}
          />
        )}

        {currentView === 'post-meeting' && (
          <PostMeetingView
            meeting={selectedMeeting}
            onBackToHub={() => setCurrentView('dashboard')}
            onReturnToLive={() => setCurrentView('live-room')}
            showToast={showToast}
          />
        )}
      </main>

      {/* Modals */}
      <JoinModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
        onJoin={handleJoinWithCode}
      />

      <ScheduleModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        onSchedule={handleScheduleMeeting}
      />

      {/* Global Toast Feedback */}
      <Toast toast={toast} onClose={() => setToast(null)} />

    </div>
  );
}
