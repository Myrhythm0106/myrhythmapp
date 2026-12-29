import { REVIEW_GROUPS, reviewGroup, startsSelected, type ReviewGroup } from './reviewGroups';
import { ActionOrigin } from '@/components/memoryBridge/ActionOrigin';
import React, { useEffect, useMemo, useState } from 'react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { TranscriptView } from '@/components/memoryBridge/TranscriptView';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarPicker } from '@/components/ui/calendar';
import { LoopInPicker, AdhocLoopIn } from '@/components/shared/LoopInPicker';
import {
  Loader2, CalendarPlus, Plus, Trash2, ChevronDown, ChevronUp, CalendarDays, Clock, X,
} from 'lucide-react';
import { useUndoableDelete } from '@/hooks/useUndoableDelete';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { format, parseISO, addDays } from 'date-fns';
import { cn } from '@/lib/utils';
import { suggestSlots, savedPeakHours, type BusyItem } from '@/launch/scheduling/suggestSlots';
import type { ActionOverride } from '@/components/memoryBridge/capture-brief/model/scheduleFromMeeting';
import { type MeetingSummaryModel } from '@/components/memoryBridge/ExecutiveSummaryPanel';
import { ReviewBriefing } from './ReviewBriefing';
import { buildExecutiveSummary, extractDecisions, extractOpenQuestions, extractThemes } from '@/components/memoryBridge/capture-brief/model/synthesize';
import type { BriefAction } from '@/components/memoryBridge/capture-brief/model/types';

export interface ReviewRowState {
  id: string;
  include: boolean;
  group?: ReviewGroup;
  declined?: boolean;
  text: string;
  owner: string;
  date: string;          // YYYY-MM-DD
  time: string;          // HH:mm
  dueDate: string;       // YYYY-MM-DD or ''
  priority: number;
  circleMemberIds: string[];
  adhocLoopIns: AdhocLoopIn[];
  slotIsSuggestion: boolean;
  needsCheck: boolean;
  sourceQuote?: string;
  userAdded?: boolean;
  /** Seconds into the recording where this was said. */
  saidAt?: number | null;
}

interface ReviewStepProps {
  isOpen: boolean;
  onClose: () => void;
  meetingId?: string;
  meetingTitle: string;
  /** Held document that is deleted once the user approves */
  sourceFilePath?: string;
  sourceFileName?: string;
  /** Commits the approved rows. Returns when scheduling has finished. */
  onCommit: (actionIds: string[], overrides: Map<string, ActionOverride>) => Promise<void>;
}

function isoDay(offset = 0): string {
  return format(addDays(new Date(), offset), 'yyyy-MM-dd');
}

function niceDate(iso: string): string {
  try {
    return format(parseISO(iso), 'EEE d MMM');
  } catch {
    return iso;
  }
}

const PRIORITIES = [
  { value: '1', label: 'High' },
  { value: '3', label: 'Medium' },
  { value: '5', label: 'Low' },
];

const priorityValue = (n: number) => (n <= 2 ? '1' : n >= 4 ? '5' : '3');

/** Step description field that grows to fit the full text — never truncates. */
function StepTextField({
  value, onChange, className,
}: { value: string; onChange: (v: string) => void; className?: string }) {
  const ref = React.useRef<HTMLTextAreaElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.max(el.scrollHeight, 44)}px`;
  }, [value]);

  return (
    <textarea
      ref={ref}
      value={value}
      onChange={e => onChange(e.target.value)}
      aria-label="Step description"
      rows={1}
      className={cn(
        'flex w-full rounded-md border border-input bg-background px-3 py-2.5 text-base ring-offset-background',
        'placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        'resize-none overflow-hidden min-h-14 leading-snug',
        className,
      )}
    />
  );
}

// "Not yet" keeps my edits on this device until I come back and schedule.
const DRAFT_KEY = (id: string) => `myrhythm.reviewDraft.${id}`;
type DraftFields = Pick<ReviewRowState, 'include' | 'text' | 'owner' | 'date' | 'time' | 'dueDate' | 'priority'>;
function saveDraft(id: string, rows: ReviewRowState[]) {
  try {
    const d: Record<string, DraftFields> = {};
    rows.forEach(r => { d[r.id] = { include: r.include, text: r.text, owner: r.owner, date: r.date, time: r.time, dueDate: r.dueDate, priority: r.priority }; });
    localStorage.setItem(DRAFT_KEY(id), JSON.stringify(d));
  } catch { /* noop */ }
}
function readDraft(id: string): Record<string, DraftFields> | null {
  try { const raw = localStorage.getItem(DRAFT_KEY(id)); return raw ? JSON.parse(raw) : null; } catch { return null; }
}
function clearDraft(id: string) { try { localStorage.removeItem(DRAFT_KEY(id)); } catch { /* noop */ } }

/** Tap-friendly date control used on every breakpoint. */
function DateField({
  value, onChange, placeholder, allowClear,
}: { value: string; onChange: (v: string) => void; placeholder: string; allowClear?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex items-center gap-1">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="h-14 min-h-14 justify-start gap-2 px-3 text-base font-normal"
          >
            <CalendarDays className="h-4 w-4 shrink-0 opacity-70" />
            {value ? niceDate(value) : <span className="text-muted-foreground">{placeholder}</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <CalendarPicker
            mode="single"
            selected={value ? parseISO(value) : undefined}
            onSelect={(d) => {
              if (d) onChange(format(d, 'yyyy-MM-dd'));
              setOpen(false);
            }}
            initialFocus
            className="pointer-events-auto"
          />
        </PopoverContent>
      </Popover>
      {allowClear && value && (
        <Button
          variant="ghost"
          size="icon"
          aria-label="Clear date"
          className="h-14 w-14"
          onClick={() => onChange('')}
        >
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}

function TimeField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative">
      <Clock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-70" />
      <Input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Start time"
        className="h-14 min-h-14 pl-9 text-base"
      />
    </div>
  );
}

/**
 * The single review-and-edit surface for Memory Bridge.
 * Nothing reaches the calendar until "Add to my diary" is pressed here.
 */
export function ReviewStep({
  isOpen, onClose, meetingId, meetingTitle, sourceFilePath, sourceFileName, onCommit,
}: ReviewStepProps) {
  const [rows, setRows] = useState<ReviewRowState[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [confirmedAccurate, setConfirmedAccurate] = useState(false);
  const [adding, setAdding] = useState(false);
  const [newText, setNewText] = useState('');
  const [pendingRemove, setPendingRemove] = useState<ReviewRowState | null>(null);
  const { deleteWithUndo } = useUndoableDelete();
  const [view, setView] = useState<'table' | 'list'>('list');
  const [loadFailed, setLoadFailed] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [sourceRecordingId, setSourceRecordingId] = useState<string | undefined>();
  const [meetingSummaryData, setMeetingSummaryData] = useState<{
    date: string;
    participants: string[];
    context?: string;
    transcript: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen || !meetingId) return;
    let cancelled = false;
    setLoading(true);
    setLoadFailed(false);
    setExpanded(new Set());
    setSourceRecordingId(undefined);
    setView('list');
    setConfirmedAccurate(false);
    (async () => {
      const [actionsResult, meetingResult] = await Promise.all([
        supabase
          .from('extracted_actions')
          .select('*')
          .eq('meeting_recording_id', meetingId)
          .is('calendar_event_id', null),
        supabase
          .from('meeting_recordings')
          .select('started_at, created_at, participants, meeting_context, transcript, recording_id')
          .eq('id', meetingId)
          .maybeSingle(),
      ]);
      if (cancelled) return;
      const { data, error } = actionsResult;
      const meeting = meetingResult.data;
      if (meeting) {
        setSourceRecordingId(meeting.recording_id || undefined);
        const participantNames = Array.isArray(meeting.participants)
          ? (meeting.participants as any[])
              .map(person => typeof person === 'string' ? person : person?.name)
              .filter((name): name is string => Boolean(name))
          : [];
        setMeetingSummaryData({
          date: new Date(meeting.started_at || meeting.created_at).toLocaleDateString(undefined, {
            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
          }),
          participants: participantNames,
          context: meeting.meeting_context || undefined,
          transcript: meeting.transcript || '',
        });
      } else {
        setMeetingSummaryData(null);
      }
      if (error) {
        setLoadFailed(true);
        console.warn('ReviewStep: failed to load actions', error);
        setRows([]);
      } else {
        setRows(
          (data || []).map((a: any) => {
            const date = a.scheduled_date || a.proposed_date || '';
            return {
              id: a.id,
              include: startsSelected(a),
              group: reviewGroup(a),
              text: a.action_text || a.what_outcome || '',
              owner: a.owner || a.assigned_to || 'Me',
              date,
              time: (a.scheduled_time || a.proposed_time || '').slice(0, 5),
              dueDate: a.end_date || '',
              priority: a.priority_level ?? 3,
              circleMemberIds: (a.assigned_watchers || []) as string[],
              adhocLoopIns: (a.adhoc_loop_ins || []) as AdhocLoopIn[],
              slotIsSuggestion: !a.scheduled_date,
              needsCheck: Boolean(a.requires_review) || Number(a.confidence_score ?? 1) < 0.65,
              sourceQuote: a.source_quote || a.transcript_excerpt || undefined,
              userAdded: a.extraction_method === 'user_added',
              saidAt: a.timestamp_in_recording ?? null,
            } as ReviewRowState;
          }),
        );
      }
      const draftRows = readDraft(meetingId);
      if (draftRows) setRows(prev => prev.map(r => (draftRows[r.id] ? { ...r, ...draftRows[r.id] } : r)));
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [isOpen, meetingId, reloadKey]);

  const included = useMemo(() => rows.filter(r => r.include), [rows]);

  const executiveSummary = useMemo<MeetingSummaryModel>(() => {
    const actions: BriefAction[] = rows.map(row => ({
      id: row.id,
      text: row.text,
      owner: row.owner || 'Me',
      due: row.dueDate || row.date || undefined,
      priority: row.priority,
      priorityLabel: row.priority <= 2 ? 'High' : row.priority >= 4 ? 'Low' : 'Medium',
      confidence: row.needsCheck ? 0.6 : 0.9,
      sourceQuote: row.sourceQuote,
    }));
    const transcript = meetingSummaryData?.transcript || '';
    const decisions = extractDecisions(actions, transcript);
    const themes = extractThemes(transcript);
    const openQuestions = extractOpenQuestions(transcript, actions);
    const participants = meetingSummaryData?.participants || [];
    const summary = actions.length > 0
      ? buildExecutiveSummary({ title: meetingTitle, participants, actions, decisions, themes })
      : transcript.trim()
        ? `No next steps were found. What was said: ${transcript.trim().split(/(?<=[.!?])\s+/).slice(0, 3).join(' ').slice(0, 320)}`
        : 'No next steps were captured from this conversation yet.';

    return {
      title: meetingTitle || 'My conversation',
      date: meetingSummaryData?.date || new Date().toLocaleDateString(),
      participants,
      context: meetingSummaryData?.context,
      summary,
      themes,
      decisions,
      openQuestions,
      counts: {
        total: rows.length,
        withProposedDate: rows.filter(row => Boolean(row.date)).length,
        scheduled: 0,
        complete: 0,
      },
    };
  }, [meetingSummaryData, meetingTitle, rows]);

  const patch = (id: string, next: Partial<ReviewRowState>) => {
    const current = rows.find(row => row.id === id);
    if (!current) return;
    const startDate = next.date ?? current.date;
    const finishDate = next.dueDate ?? current.dueDate;
    if (startDate && finishDate && finishDate < startDate) {
      toast.error('The finish date is before the start date.', {
        description: 'Please choose a finish date on or after the start date.',
      });
      return;
    }
    setRows(prev => prev.map(r => (r.id === id ? { ...r, ...next } : r)));
  };

  const toggleExpanded = (id: string) =>
    setExpanded(prev => {
      const s = new Set(prev);
      s.has(id) ? s.delete(id) : s.add(id);
      return s;
    });

  const handleAddStep = async () => {
    const text = newText.trim();
    if (!text) {
      toast.error('A next step needs some words.');
      return;
    }
    if (!meetingId) {
      toast.error("I can't add a step until this conversation is ready.");
      return;
    }
    const { data: userRes } = await supabase.auth.getUser();
    const userId = userRes?.user?.id;
    if (!userId) return;
    const { data, error } = await supabase
      .from('extracted_actions')
      .insert({
        user_id: userId,
        meeting_recording_id: meetingId,
        action_text: text,
        owner: 'Me',
        priority_level: 3,
        confidence_score: 1,
        extraction_method: 'user_added',
      })
      .select('id')
      .single();
    if (error || !data) {
      toast.error('Could not add that step');
      return;
    }
    setRows(prev => [
      ...prev,
      {
        id: data.id,
        include: true,
        text,
        owner: 'Me',
        date: isoDay(1),
        time: '09:00',
        dueDate: '',
        priority: 3,
        circleMemberIds: [],
        adhocLoopIns: [],
        slotIsSuggestion: true,
        needsCheck: false,
      },
    ]);
    setNewText('');
    setAdding(false);
  };

  const requestRemove = (id: string) => {
    const row = rows.find(item => item.id === id);
    if (row) setPendingRemove(row);
  };

  const confirmRemove = () => {
    const row = pendingRemove;
    if (!row) return;
    const index = rows.findIndex(item => item.id === row.id);
    setPendingRemove(null);
    deleteWithUndo({
      id: row.id,
      label: row.text || 'this next step',
      fromCapture: true,
      onOptimisticRemove: () => setRows(prev => prev.filter(item => item.id !== row.id)),
      onRestore: () => setRows(prev => {
        if (prev.some(item => item.id === row.id)) return prev;
        const next = [...prev];
        next.splice(Math.max(0, Math.min(index, next.length)), 0, row);
        return next;
      }),
      onCommit: async () => {
        const { error } = await supabase.from('extracted_actions').delete().eq('id', row.id);
        if (error) throw error;
      },
    });
  };

  const cleanupSourceDocument = async (approvedCount: number) => {
    if (!sourceFilePath) return;
    const { data: userRes } = await supabase.auth.getUser();
    const userId = userRes?.user?.id;
    let auditId: string | undefined;
    if (userId) {
      const { data: auditRow } = await supabase
        .from('document_import_audit')
        .insert({
          user_id: userId,
          meeting_id: meetingId ?? null,
          file_path: sourceFilePath,
          file_name: sourceFileName ?? null,
          actions_sent_count: approvedCount,
          deletion_status: 'pending',
        })
        .select('id')
        .single();
      auditId = auditRow?.id as string | undefined;
    }

    let deletionStatus: 'deleted' | 'failed' = 'deleted';
    let deletionError: string | null = null;
    try {
      const { error: rmErr } = await supabase.storage.from('document-imports').remove([sourceFilePath]);
      if (rmErr) throw rmErr;
    } catch (e: any) {
      deletionStatus = 'failed';
      deletionError = e?.message ?? String(e);
    }
    if (auditId) {
      await supabase
        .from('document_import_audit')
        .update({
          deleted_at: new Date().toISOString(),
          deletion_status: deletionStatus,
          deletion_error: deletionError,
        })
        .eq('id', auditId);
    }
    if (deletionStatus === 'deleted') toast.success('Approved — source document deleted and logged.');
    else toast.warning('Approved and logged, but the source document could not be deleted automatically.');
  };

  const fillMissingTimes = async (missing: { id: string; dueDate: string }[]) => {
    try {
      const { data: u } = await supabase.auth.getUser();
      const uid = u?.user?.id;
      const today = new Date();
      const { data } = await supabase.from('calendar_events').select('date,time,end_time,status')
        .eq('user_id', uid).gte('date', format(today, 'yyyy-MM-dd')).lte('date', format(addDays(today, 14), 'yyyy-MM-dd'));
      const busy: BusyItem[] = ((data || []) as BusyItem[]).filter(b => b.time);
      rows.forEach(r => { if (r.include && r.date && r.time) busy.push({ date: r.date, time: r.time }); });
      const out: { id: string; date: string; time: string }[] = [];
      for (const m of missing) {
        const [slot] = suggestSlots({ busy, peakHours: savedPeakHours(uid) ?? undefined, dueDate: m.dueDate || undefined, count: 1, days: 14 });
        if (!slot) continue;
        out.push({ id: m.id, date: slot.date, time: slot.time });
        busy.push({ date: slot.date, time: slot.time });
      }
      return out;
    } catch { return []; }
  };

  const handleCommit = async () => {
    if (included.length === 0) {
      toast.info('Tick at least one step first.');
      return;
    }
    const missingDate = included.find(row => !row.date || !row.time);
    if (missingDate) {
      // One tap: fill every missing day and time from my best hours and free gaps, then let me check.
      const filled = await fillMissingTimes(included.filter(row => !row.date || !row.time));
      if (filled.length) {
        setRows(prev => prev.map(r => { const f = filled.find(x => x.id === r.id); return f ? { ...r, date: f.date, time: f.time, slotIsSuggestion: true } : r; }));
        toast.success(filled.length === 1 ? 'I added a suggested time. Check it, then press Schedule.' : `I added ${filled.length} suggested times. Check them, then press Schedule.`);
      } else {
        setExpanded(prev => new Set(prev).add(missingDate.id));
        toast.info('Choose a day and time in the open details, then schedule.');
      }
      return;
    }
    const blankStep = included.find(row => !row.text.trim());
    if (blankStep) {
      toast.error('A next step needs some words.');
      setExpanded(prev => new Set(prev).add(blankStep.id));
      return;
    }
    const invalidDates = included.find(row => row.date && row.dueDate && row.dueDate < row.date);
    if (invalidDates) {
      toast.error('The finish date is before the start date.');
      setExpanded(prev => new Set(prev).add(invalidDates.id));
      return;
    }
    if (sourceFilePath && !confirmedAccurate) {
      toast.info('Please confirm the reviewed document before adding it to my diary.');
      return;
    }
    setSaving(true);
    try {
      // 1. Persist every edit so the review reflects reality if I come back.
      for (const r of rows) {
        const { error } = await supabase
          .from('extracted_actions')
          .update({
            action_text: r.text,
            owner: r.owner,
            assigned_to: r.owner,
            priority_level: r.priority,
            proposed_date: r.date || null,
            proposed_time: r.time || null,
            end_date: r.dueDate || null,
            assigned_watchers: r.circleMemberIds,
            adhoc_loop_ins: r.adhocLoopIns as any,
          })
          .eq('id', r.id);
        if (error) throw error;
      }

      // 2. Commit only the included rows, with exactly the agreed slots.
      const overrides = new Map<string, ActionOverride>();
      for (const r of included) {
        overrides.set(r.id, {
          text: r.text,
          date: r.date,
          time: r.time,
          dueDate: r.dueDate || undefined,
          priority: r.priority,
        });
      }
      await onCommit(included.map(r => r.id), overrides);
      await cleanupSourceDocument(included.length);
      clearDraft(meetingId);
      onClose();
    } catch (e) {
      console.error('ReviewStep commit failed', e);
      toast.error('Could not add these to my diary. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  const renderPeople = (r: ReviewRowState) => (
    <LoopInPicker
      circleMemberIds={r.circleMemberIds}
      adhocLoopIns={r.adhocLoopIns}
      onChange={({ circleMemberIds, adhocLoopIns }) => patch(r.id, { circleMemberIds, adhocLoopIns })}
      triggerLabel={
        r.circleMemberIds.length + r.adhocLoopIns.length > 0
          ? `${r.circleMemberIds.length + r.adhocLoopIns.length} looped in`
          : 'Loop someone in'
      }
    />
  );

  return (
    <Dialog open={isOpen} onOpenChange={open => { if (!open && !saving) onClose(); }}>
      <DialogContent
        className="launch-theme max-w-5xl w-screen max-w-[100vw] h-[100dvh] rounded-none sm:w-[calc(100vw-1rem)] sm:h-[92dvh] sm:rounded-lg p-0 gap-0 flex flex-col bg-background"
        aria-describedby={undefined}
      >
        {/* Header */}
        <div className="shrink-0 border-b border-border px-4 md:px-6 pb-4 pt-[max(1rem,env(safe-area-inset-top))] pr-14">
          <DialogTitle className="text-xl md:text-2xl font-semibold text-foreground">
            My conversation review
          </DialogTitle>
          <p className="text-sm md:text-base text-muted-foreground mt-1">
            From “{meetingTitle}”. Choose what fits. You decide what enters your diary.
          </p>

          {sourceFilePath && (
            <p className="text-xs text-primary mt-2">
              My document stays here until I confirm, then it is deleted.
            </p>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 md:px-6 py-4">
          {loading ? (
            <div className="py-16 text-center text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin mx-auto mb-2" />
              Gathering my next steps…
            </div>
          ) : loadFailed ? (
            <div role="alert" className="py-8 space-y-4 text-base"><p>My saved next steps could not be opened. Nothing has been changed.</p><Button variant="outline" className="min-h-14" onClick={() => setReloadKey(key => key + 1)}>Try again</Button></div>
          ) : (
            <>
              <ReviewBriefing model={executiveSummary} recordingId={sourceRecordingId} />
              {rows.length === 0 && <p className="py-6 text-base text-muted-foreground">No unscheduled steps to check. Add a step below or return to your conversation.</p>}

              {/* ---------- Table view ---------- */}
              {view === 'table' && (
              <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
                <table className="w-full min-w-[960px] text-left">
                  <thead>
                    <tr className="text-xs uppercase tracking-wide text-muted-foreground">
                      <th className="w-10 py-2" />
                      <th className="py-2">My next step</th>
                      <th className="py-2 w-32">Owner</th>
                      <th className="py-2 w-56">Start</th>
                      <th className="py-2 w-44">Due</th>
                      <th className="py-2 w-32">Priority</th>
                      <th className="py-2 w-44">People</th>
                      <th className="w-12 py-2" />
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(r => (
                      <tr
                        key={r.id}
                        className={cn(
                          'border-t border-border align-top',
                          !r.include && 'opacity-45',
                        )}
                      >
                        <td className="py-3">
                          <Checkbox
                            checked={r.include}
                            onCheckedChange={v => patch(r.id, { include: Boolean(v) })}
                            aria-label="Include this step"
                          />
                        </td>
                        <td className="py-3 pr-3">
                          <StepTextField
                            value={r.text}
                            onChange={v => patch(r.id, { text: v })}
                          />
                          <div className="mt-1 flex flex-wrap items-center gap-2">
                            {r.needsCheck && (
                              <Badge variant="outline" className="text-base border-primary/50 text-primary">
                                Possible step, for me to check
                              </Badge>
                            )}
                          </div>
                          <ActionOrigin meetingId={meetingId} actionId={r.id} quote={r.sourceQuote} userAdded={r.userAdded} />
                        </td>
                        <td className="py-3 pr-3">
                          <Input
                            value={r.owner}
                            onChange={e => patch(r.id, { owner: e.target.value })}
                            className="h-14 text-base"
                            aria-label="Owner"
                          />
                        </td>
                        <td className="py-3 pr-3">
                          <div className="flex flex-col gap-1">
                            <DateField
                              value={r.date}
                              onChange={v => patch(r.id, { date: v, slotIsSuggestion: false })}
                              placeholder="Pick a day"
                            />
                            <TimeField value={r.time} onChange={v => patch(r.id, { time: v, slotIsSuggestion: false })} />
                            {r.slotIsSuggestion && (
                              <span className="text-base text-muted-foreground">suggested slot</span>
                            )}
                          </div>
                        </td>
                        <td className="py-3 pr-3">
                          <DateField
                            value={r.dueDate}
                            onChange={v => patch(r.id, { dueDate: v })}
                            placeholder="No due date"
                            allowClear
                          />
                        </td>
                        <td className="py-3 pr-3">
                          <Select
                            value={priorityValue(r.priority)}
                            onValueChange={v => patch(r.id, { priority: Number(v) })}
                          >
                            <SelectTrigger className="h-14 text-base"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              {PRIORITIES.map(p => (
                                <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="py-3 pr-3">{renderPeople(r)}</td>
                        <td className="py-3">
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label="Remove this step"
                            className="h-14 w-14 text-muted-foreground hover:text-destructive"
                            onClick={() => requestRemove(r.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              )}

              {/* Calm grouped cards; the spreadsheet remains an optional view. */}
              {view === 'list' && (
                <div className="space-y-6">
                  {REVIEW_GROUPS.map(group => {
                    const groupRows = rows.filter(r => (r.group || 'steps') === group.id);
                    if (!groupRows.length) return null;
                    return (
                      <section key={group.id} aria-label={group.title}>
                        <h3 className="text-lg font-semibold text-foreground">{group.title} <span className="text-muted-foreground font-normal">{groupRows.length}</span></h3>
                        <p className="mt-1 mb-3 text-base text-muted-foreground">{group.hint}</p>
                        <div className="space-y-3">
                          {groupRows.map(r => {
                            const open = expanded.has(r.id);
                            return (
                              <article key={r.id} className={cn('launch-card launch-accent-act rounded-xl border border-border bg-card p-4', r.include && 'border-launch-ink/30', r.declined && 'bg-muted/40')}>
                                <p className="text-lg font-medium leading-relaxed break-words text-foreground">{r.text}</p>
                                <p className="mt-1 text-base text-muted-foreground">{r.owner || 'Me'}</p>
                                <p className="mt-1 text-base text-launch-teal">{r.date && r.time ? `${r.slotIsSuggestion ? 'Suggested: ' : ''}${niceDate(r.date)} at ${r.time}` : 'A time can be suggested when you schedule.'}</p>
                                <div className="mt-3 flex flex-wrap items-center gap-2">
                                  <Button variant="ghost" className={cn('min-h-14 border border-border text-foreground', r.include && 'bg-launch-ink/10 border-launch-ink/30 text-launch-ink')} aria-pressed={r.include} onClick={() => patch(r.id, { include: !r.include, declined: false })}>
                                    <CalendarPlus className="h-4 w-4" />{r.include ? 'Accepted' : 'Accept step'}
                                  </Button>
                                  <Button variant="ghost" className="min-h-14 text-muted-foreground" aria-pressed={Boolean(r.declined)} onClick={() => patch(r.id, { include: false, declined: !r.declined })}>
                                    {r.declined ? 'Reconsider' : 'Decline step'}
                                  </Button>
                                  <Button variant="ghost" className="min-h-14 text-foreground" aria-expanded={open} onClick={() => toggleExpanded(r.id)}>
                                    {open ? <ChevronUp /> : <ChevronDown />}{open ? 'Close details' : 'Details'}
                                  </Button>
                                </div>
                                {open && (
                                  <div className="mt-4 border-t border-border pt-4 space-y-4">
                                    <StepTextField value={r.text} onChange={v => patch(r.id, { text: v })} />
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                      <div className="min-w-0"><p className="mb-1 text-base text-muted-foreground">Day</p><DateField value={r.date} onChange={v => patch(r.id, { date: v, slotIsSuggestion: false })} placeholder="Pick a day" /></div>
                                      <div><p className="mb-1 text-base text-muted-foreground">Time</p><TimeField value={r.time} onChange={v => patch(r.id, { time: v, slotIsSuggestion: false })} /></div>
                                    </div>
                                    {r.slotIsSuggestion && r.date && <p className="text-base text-muted-foreground">Suggested time. You can change it before scheduling.</p>}
                                    <label className="block text-base text-muted-foreground">Owner<Input value={r.owner} onChange={e => patch(r.id, { owner: e.target.value })} className="mt-1 min-h-14 text-base" /></label>
                                    <div><p className="mb-1 text-base text-muted-foreground">Due date, if needed</p><DateField value={r.dueDate} onChange={v => patch(r.id, { dueDate: v })} placeholder="No due date" allowClear /></div>
                                    <div><p className="mb-1 text-base text-muted-foreground">Priority</p><Select value={priorityValue(r.priority)} onValueChange={v => patch(r.id, { priority: Number(v) })}><SelectTrigger className="min-h-14 text-base"><SelectValue /></SelectTrigger><SelectContent>{PRIORITIES.map(p => <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>)}</SelectContent></Select></div>
                                    <ActionOrigin meetingId={meetingId} actionId={r.id} quote={r.sourceQuote} userAdded={r.userAdded} />
                                    <div className="launch-accent-people">{renderPeople(r)}</div>
                                    <Button variant="ghost" className="min-h-14 text-destructive" onClick={() => requestRemove(r.id)}><Trash2 />Remove this step</Button>
                                  </div>
                                )}
                              </article>
                            );
                          })}
                        </div>
                      </section>
                    );
                  })}
                </div>
              )}
            </>
          )}

          <details className="mt-2">
            <summary className="min-h-14 flex items-center cursor-pointer text-base text-muted-foreground">Transcript and table</summary>
            <div className="flex flex-wrap items-center gap-2">
            <div role="tablist" aria-label="Show my actions as" className="hidden md:inline-flex rounded-lg border border-border p-1">
              {(['table', 'list'] as const).map(v => (
                <Button
                  variant="ghost"
                  key={v}
                  type="button"
                  role="tab"
                  aria-selected={view === v}
                  onClick={() => setView(v)}
                  className={cn(
                    'min-h-14 min-w-[80px] rounded-md px-4 text-base font-semibold',
                    view === v ? 'bg-launch-teal/10 text-launch-ink' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {v === 'table' ? 'Table' : 'Simple list'}
                </Button>
              ))}
            </div>
            {meetingId && !sourceFilePath && (
              <Button variant="outline" className="min-h-14" onClick={() => setShowTranscript(true)}>
                Read full transcript
              </Button>
            )}
            </div>
          </details>

          {/* Add a step the recording missed */}
          {!loading && meetingId && (
            <div className="mt-4">
              {adding ? (
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input
                    autoFocus
                    value={newText}
                    onChange={e => setNewText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAddStep()}
                    placeholder="Something I said I'd do…"
                    className="min-h-14 text-base"
                  />
                  <div className="flex gap-2">
                    <Button className="min-h-14" onClick={handleAddStep}>Add</Button>
                    <Button variant="ghost" className="min-h-14" onClick={() => { setAdding(false); setNewText(''); }}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <Button variant="outline" className="min-h-14" onClick={() => setAdding(true)}>
                  <Plus className="h-4 w-4 mr-2" /> Add a step
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Sticky footer */}
        <div className="shrink-0 border-t border-border bg-card px-4 md:px-6 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] space-y-3">
          {sourceFilePath && (
            <label className="flex items-start gap-2 text-sm text-foreground cursor-pointer">
              <Checkbox
                checked={confirmedAccurate}
                onCheckedChange={v => setConfirmedAccurate(Boolean(v))}
                className="mt-0.5"
              />
              <span>
                I confirm these match my document. Approving deletes the uploaded file.
              </span>
            </label>
          )}
          <div className="grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-1 sm:flex">
            <span className="order-2 text-base text-muted-foreground sm:order-1 sm:mr-auto">
              {included.length} of {rows.length} selected
            </span>
              <Button variant="ghost" className="order-3 min-h-14 sm:order-2" disabled={saving} onClick={() => { saveDraft(meetingId, rows); onClose(); }}>
                Not yet
              </Button>
              <Button
                variant="action"
                className="order-1 col-span-2 min-h-14 h-auto whitespace-normal w-full sm:order-3 sm:w-auto"
                onClick={handleCommit}
                disabled={saving || included.length === 0 || (!!sourceFilePath && !confirmedAccurate)}
              >
                {saving ? (
                  <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Adding…</>
                ) : (
                  <><CalendarPlus className="h-4 w-4 mr-2" /> Schedule {included.length} {included.length === 1 ? 'step' : 'steps'}</>
                )}
              </Button>
          </div>
        </div>
      </DialogContent>
      <TranscriptView
        open={showTranscript}
        onClose={() => setShowTranscript(false)}
        meetingId={meetingId}
        title={meetingTitle}
        onActionsUpdated={() => setReloadKey(k => k + 1)}
      />
      <AlertDialog open={Boolean(pendingRemove)} onOpenChange={(open) => !open && setPendingRemove(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove this step?</AlertDialogTitle>
            <AlertDialogDescription>
              “{pendingRemove?.text || 'This next step'}” will be removed from this review. I can bring it back for 10 seconds if I change my mind.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setPendingRemove(null)}>Keep it</AlertDialogCancel>
            <AlertDialogAction onClick={confirmRemove} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Dialog>
  );
}
