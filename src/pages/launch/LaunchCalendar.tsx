import { StillOpenList } from '@/launch/reminders/StillOpenList';
import React, { useEffect, useMemo, useState } from 'react';
import { RhythmDayBands } from '@/components/launch/rhythm/RhythmDayBands';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { LaunchLayout } from '@/components/launch/LaunchLayout';
import { LaunchHeroBand } from '@/components/launch/LaunchHeroBand';
import { LaunchCard } from '@/components/launch/LaunchCard';
import { Share2, ChevronLeft, ChevronRight, FileUp, Bell, BellOff } from 'lucide-react';
import { LaunchButton } from '@/components/launch/LaunchButton';
import { useAuth } from '@/hooks/useAuth';
import { useLaunchSavedVision, useLaunchFocusDisplay } from '@/hooks/useLaunchFocusDisplay';

import { LaunchViewSwitcher, CalendarView } from '@/components/launch/calendar/LaunchViewSwitcher';
import { LaunchDayView } from '@/components/launch/calendar/LaunchDayView';
import { LaunchWeekView } from '@/components/launch/calendar/LaunchWeekView';
import { LaunchMonthView } from '@/components/launch/calendar/LaunchMonthView';
import { LaunchYearView } from '@/components/launch/calendar/LaunchYearView';
import { LaunchAddEventModal } from '@/components/launch/calendar/LaunchAddEventModal';
import { LaunchRescheduleModal } from '@/components/launch/calendar/LaunchRescheduleModal';
import { LaunchSyncBar } from '@/components/launch/calendar/LaunchSyncBar';
import { SendMyWeekBar } from '@/components/launch/calendar/SendMyWeekBar';

import {
  format,
  addDays,
  subDays,
  addMonths,
  subMonths,
  addYears,
  subYears,
  startOfMonth,
  endOfMonth,
  startOfYear,
  endOfYear,
  startOfWeek,
  endOfWeek,
} from 'date-fns';
import { useLaunchCalendarEvents, LaunchCalendarEvent } from '@/hooks/useLaunchCalendarEvents';
import { useLaunchActionReminders, LaunchActionReminder } from '@/hooks/useLaunchActionReminders';
import { LaunchReminderSheet } from '@/components/launch/calendar/LaunchReminderSheet';
import { LaunchAiPlanAssist } from '@/components/launch/calendar/LaunchAiPlanAssist';
import { usePlanningDay, usePlanningScope, periodStartFor } from '@/hooks/usePlanningScope';
import { DocumentImportCard, DocumentImportResult } from '@/components/memoryBridge/DocumentImportCard';
import { ReviewStep } from '@/components/memoryBridge/review/ReviewStep';
import { scheduleExtractedActions } from '@/components/memoryBridge/capture-brief/model/scheduleFromMeeting';
import { supabase } from '@/integrations/supabase/client';
import { convertActionToCalendarEvent } from '@/utils/calendarIntegration';
import { toast } from 'sonner';

export default function LaunchCalendar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialView = (searchParams.get('view') as CalendarView) || 'day';
  const [currentView, setCurrentView] = useState<CalendarView>(
    (['day', 'week', 'month', 'year'] as CalendarView[]).includes(initialView) ? initialView : 'day'
  );
  const [selectedDate, setSelectedDate] = useState(() => {
    const day = searchParams.get('date');
    const parsed = day && /^\d{4}-\d{2}-\d{2}$/.test(day) ? new Date(`${day}T00:00:00`) : new Date();
    return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  });
  const [showAddModal, setShowAddModal] = useState(false);
  const [rescheduleTarget, setRescheduleTarget] = useState<LaunchCalendarEvent | null>(null);
  const [assistOpen, setAssistOpen] = useState(searchParams.get('assist') === '1');
  const [showImportCard, setShowImportCard] = useState(false);
  const [importResult, setImportResult] = useState<DocumentImportResult | null>(null);
  const [showImportDialog, setShowImportDialog] = useState(false);
  const { user } = useAuth();
  const savedVision = useLaunchSavedVision();
  const focusDisplay = useLaunchFocusDisplay();
  const [showReminders, setShowReminders] = useState(() => {
    try {
      return localStorage.getItem('launch.calendar.showReminders') !== '0';
    } catch {
      return true;
    }
  });
  const [selectedReminder, setSelectedReminder] = useState<LaunchActionReminder | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('launch.calendar.showReminders', showReminders ? '1' : '0');
    } catch { /* storage unavailable */ }
  }, [showReminders]);


  const { dayOfWeek } = usePlanningDay();
  const weekScope = usePlanningScope('week', selectedDate, dayOfWeek);
  const dayScope = usePlanningScope('day', selectedDate, dayOfWeek);
  const assistScope = currentView === 'day' ? 'day' : 'week';

  // If ?assist=1, scroll the commitment banner into view on mount
  useEffect(() => {
    if (searchParams.get('assist') === '1') {
      setAssistOpen(true);
      requestAnimationFrame(() => {
        document.getElementById('commitment-banner')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [searchParams]);

  // Vision cascade state
  const [yearVision, setYearVision] = useState('');
  const [monthFocus, setMonthFocus] = useState('');
  const [weekFocus, setWeekFocus] = useState('');


  const { rangeStart, rangeEnd } = useMemo(() => {
    switch (currentView) {
      case 'day':
        return { rangeStart: selectedDate, rangeEnd: selectedDate };
      case 'week':
        return { rangeStart: startOfWeek(selectedDate), rangeEnd: endOfWeek(selectedDate) };
      case 'month':
        return { rangeStart: startOfMonth(selectedDate), rangeEnd: endOfMonth(selectedDate) };
      case 'year':
        return { rangeStart: startOfYear(selectedDate), rangeEnd: endOfYear(selectedDate) };
    }
  }, [currentView, selectedDate]);

  const { events, addEvent, updateStatus, carryOver, reschedule, setPrivate, decideCircleItem } = useLaunchCalendarEvents(
    rangeStart,
    rangeEnd
  );

  const { reminders, refresh: refreshReminders } = useLaunchActionReminders(
    rangeStart,
    rangeEnd,
    showReminders
  );

  const dayReminders = reminders.filter(
    (r) => format(r.dueAt, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
  );

  const filteredDayEvents = events.filter(
    (e) => format(e.date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
  );

  const handleAddEvent = (event: {
    title: string;
    time: string;
    type: string;
    description?: string;
    watchers?: string[];
    reminder_level?: 'gentle' | 'steady' | 'strong' | 'custom' | 'off';
    reminder_offsets_minutes?: number[];
  }) => {
    addEvent({ ...event, date: selectedDate });
  };

  const handleEventStatusChange = (idx: number, status: LaunchCalendarEvent['status']) => {
    const evt = sortedDayEvents()[idx];
    if (evt && status) updateStatus(evt.id, status);
  };

  const handleEventCarryOver = (idx: number) => {
    const evt = sortedDayEvents()[idx];
    if (evt) carryOver(evt);
  };

  const handleEventReschedule = (idx: number) => {
    const evt = sortedDayEvents()[idx];
    if (evt) setRescheduleTarget(evt);
  };

  const sortedDayEvents = () =>
    [...filteredDayEvents].sort((a, b) => a.time.localeCompare(b.time));

  const handleOpenEventSource = () => navigate('/launch/memory');


  const handleNavigate = (direction: 'prev' | 'next') => {
    switch (currentView) {
      case 'day':
        setSelectedDate(direction === 'prev' ? subDays(selectedDate, 1) : addDays(selectedDate, 1));
        break;
      case 'week':
        setSelectedDate(direction === 'prev' ? subDays(selectedDate, 7) : addDays(selectedDate, 7));
        break;
      case 'month':
        setSelectedDate(direction === 'prev' ? subMonths(selectedDate, 1) : addMonths(selectedDate, 1));
        break;
      case 'year':
        setSelectedDate(direction === 'prev' ? subYears(selectedDate, 1) : addYears(selectedDate, 1));
        break;
    }
  };

  const handleDaySelect = (date: Date) => {
    setSelectedDate(date);
    setCurrentView('day');
  };

  const handleMonthSelect = (date: Date) => {
    setSelectedDate(date);
    setCurrentView('month');
  };

  const getHeaderTitle = () => {
    switch (currentView) {
      case 'day':
        return format(selectedDate, 'EEEE, MMMM d');
      case 'week':
        return `Week of ${format(selectedDate, 'MMM d, yyyy')}`;
      case 'month':
        return format(selectedDate, 'MMMM yyyy');
      case 'year':
        return format(selectedDate, 'yyyy');
    }
  };

  return (
    <LaunchLayout>
      <LaunchHeroBand
        eyebrow="Commit"
        title="Calendar"
        subtitle="Your day, week, month and year, planned around your energy, not the clock."
      />

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-10 pb-24">
        <RhythmDayBands date={selectedDate} />
        {/* Controls */}
        <LaunchCard className="bg-launch-ivory border-launch-gold/30 mb-4 p-4">
          <div className="flex flex-wrap items-center justify-between gap-y-2 gap-x-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleNavigate('prev')}
                aria-label="Previous"
                className="min-h-14 min-w-14 inline-flex items-center justify-center hover:bg-launch-gold/10 rounded-xl transition-colors"
              >
                <ChevronLeft className="h-5 w-5 text-launch-ink" />
              </button>
              <h1 className="text-lg md:text-xl font-semibold text-launch-ink font-display min-w-0 flex-1 text-center">
                {getHeaderTitle()}
              </h1>
              <button
                onClick={() => handleNavigate('next')}
                aria-label="Next"
                className="min-h-14 min-w-14 inline-flex items-center justify-center hover:bg-launch-gold/10 rounded-xl transition-colors"
              >
                <ChevronRight className="h-5 w-5 text-launch-ink" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowReminders((s) => !s)}
                className="min-h-14 min-w-14 px-3 justify-center rounded-xl hover:bg-launch-gold/10 text-base text-launch-ink/80 font-medium hover:text-launch-ink inline-flex items-center gap-1"
                title={showReminders ? 'Hide reminder nudges' : 'Show reminder nudges'}
                aria-pressed={showReminders}
              >
                {showReminders ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
                <span className="hidden sm:inline">Reminders</span>
              </button>
              <button
                onClick={() => setShowImportCard((s) => !s)}
                className="min-h-14 min-w-14 px-3 justify-center rounded-xl hover:bg-launch-gold/10 text-base text-launch-ink/80 font-medium hover:text-launch-ink inline-flex items-center gap-1"
                title="Import schedule from a document"
              >
                <FileUp className="h-4 w-4" />
                Import
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="min-h-14 min-w-14 px-4 rounded-xl text-base text-white font-semibold bg-brand-orange-500 hover:bg-brand-orange-600"
              >
                + Add
              </button>
              <LaunchButton variant="secondary" size="icon" aria-label="Share my diary" className="min-h-14 min-w-14 border-launch-gold/30 text-launch-ink hover:bg-launch-gold/10">
                <Share2 className="h-5 w-5" />
              </LaunchButton>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <LaunchViewSwitcher className="flex-1" currentView={currentView} onViewChange={setCurrentView} />
            <button type="button" onClick={() => navigate('/launch/vision-statement')}
              className="min-h-14 rounded-full px-4 text-base text-launch-ink/80 self-start sm:self-auto hover:bg-launch-cream hover:text-launch-ink">Vision</button>
          </div>
        </LaunchCard>

        {showImportCard && (
          <DocumentImportCard
            onExtracted={(res) => {
              setImportResult(res);
              setShowImportDialog(true);
              setShowImportCard(false);
            }}
          />
        )}



        <LaunchCard className="bg-launch-ivory border-launch-gold/30 min-h-[24rem] p-4 md:p-6">

        {currentView === 'day' && (
          <LaunchDayView
            date={selectedDate}
            events={sortedDayEvents()}
            reminders={dayReminders}
            onReminderSelect={setSelectedReminder}
            inheritedVision={yearVision}
            inheritedMonthFocus={monthFocus}
            inheritedWeekFocus={weekFocus}
            onEventStatusChange={handleEventStatusChange}
            onEventCarryOver={handleEventCarryOver}
            onEventReschedule={handleEventReschedule}
            onEventOpenSource={handleOpenEventSource}
            onEventPrivacy={(e, priv) => { if (e.id) void setPrivate(e.id, priv); }}
            onCircleDecision={(e, ok) => { if (e.id) void decideCircleItem(e.id, ok); }}
            onAddYesAction={(a) => addEvent({ title: a.title, time: a.suggestedTime, type: 'task', description: 'From my YES plan', date: selectedDate })}
          />
        )}
        {currentView === 'week' && (
          <LaunchWeekView
            date={selectedDate}
            events={events}
            reminders={reminders}
            onDaySelect={handleDaySelect}
            inheritedVision={yearVision}
            inheritedMonthFocus={monthFocus}
          />
        )}
        {currentView === 'month' && (
          <LaunchMonthView
            date={selectedDate}
            events={events}
            reminders={reminders}
            onDaySelect={handleDaySelect}
            inheritedVision={yearVision}
          />
        )}
        {currentView === 'year' && (
          <LaunchYearView
            date={selectedDate}
            onMonthSelect={handleMonthSelect}
            onDaySelect={handleDaySelect}
            events={events}
            reminders={reminders}
            yearVision={yearVision}
            onYearVisionChange={setYearVision}
          />
        )}
      </LaunchCard>

        <SendMyWeekBar events={events} from={selectedDate} />

        <LaunchSyncBar />
      </div>

      <LaunchReminderSheet
        reminder={selectedReminder}
        onClose={() => setSelectedReminder(null)}
        onChanged={refreshReminders}
      />

      {currentView === 'day' && <div className="mt-4"><StillOpenList /></div>}
      <LaunchAddEventModal

        isOpen={showAddModal}

        onClose={() => setShowAddModal(false)}
        onAdd={handleAddEvent}
        selectedDate={selectedDate}
      />

      {rescheduleTarget && (
        <LaunchRescheduleModal
          isOpen={!!rescheduleTarget}
          onClose={() => setRescheduleTarget(null)}
          onSubmit={async (newDate, newTime) => {
            await reschedule(rescheduleTarget.id, newDate, newTime);
          }}
          eventTitle={rescheduleTarget.title}
          initialDate={rescheduleTarget.date}
          initialTime={rescheduleTarget.time}
        />
      )}

      <LaunchAiPlanAssist
        isOpen={assistOpen}
        onClose={() => {
          setAssistOpen(false);
          if (searchParams.get('assist')) {
            const next = new URLSearchParams(searchParams);
            next.delete('assist');
            setSearchParams(next, { replace: true });
          }
        }}
        scope={assistScope}
        vision={savedVision}
        periodStart={periodStartFor(assistScope, selectedDate, dayOfWeek)}
        onAccept={(draft) => {
          focusDisplay.setExpanded(true);
          (assistScope === 'day' ? dayScope : weekScope).save({
            core: draft.core,
            key: draft.key,
            stretch: draft.stretch,
            source: 'ai_assisted',
          });
        }}
      />

      {importResult && (
        <ReviewStep
          isOpen={showImportDialog}
          onClose={() => setShowImportDialog(false)}
          meetingId={importResult.meetingId}
          meetingTitle={importResult.title}
          sourceFilePath={importResult.filePath}
          sourceFileName={importResult.fileName}
          onCommit={async (actionIds, overrides) => {
            if (!user) return;
            try {
              const summary = await scheduleExtractedActions(
                importResult.meetingId,
                user.id,
                actionIds,
                overrides,
              );
              if (summary.scheduled > 0) {
                toast.success(
                  `${summary.scheduled} now in my diary${summary.notified > 0 ? ` · ${summary.notified} told` : ''}`,
                );
              } else {
                toast.info('Nothing was added to my diary.');
              }
            } catch (err) {
              console.error('Schedule from import failed', err);
              toast.error('Could not add these to my diary.');
            }
            setShowImportDialog(false);
            setImportResult(null);
          }}
        />
      )}
    </LaunchLayout>
  );
}

