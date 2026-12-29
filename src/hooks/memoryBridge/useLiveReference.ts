import { useCallback, useEffect, useRef, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import {
  applyTurn, emptyLiveWords, segmentsAfter, toPcm16, validPoints,
  type KeyPoint, type LiveWordsState,
} from '@/lib/memoryBridge/liveWords';

export type LiveStatus = 'off' | 'connecting' | 'live' | 'paused' | 'unavailable';
export type NotesStatus = 'idle' | 'loading' | 'paused';

const MAX_RETRIES = 4;
const AUTO_NOTES_SECONDS = 60;

/**
 * Live words and short notes while the existing recorder keeps capturing.
 * It listens to the recorder's own microphone stream, never opens a second one,
 * and a failure here never stops or changes the recording.
 */
export function useLiveReference({ stream, recording, paused, enabled, getSeconds }: {
  stream: MediaStream | null; recording: boolean; paused: boolean; enabled: boolean; getSeconds: () => number;
}) {
  const [words, setWords] = useState<LiveWordsState>(emptyLiveWords);
  const [status, setStatus] = useState<LiveStatus>('off');
  const [points, setPoints] = useState<KeyPoint[]>([]);
  const [notesStatus, setNotesStatus] = useState<NotesStatus>('idle');
  const [retryKey, setRetryKey] = useState(0);

  const wordsRef = useRef(words); wordsRef.current = words;
  const pointsRef = useRef(points); pointsRef.current = points;
  const secondsRef = useRef(getSeconds); secondsRef.current = getSeconds;
  const lastNotedIdRef = useRef(0);
  const lastNotesAtRef = useRef(0);
  const loadingRef = useRef(false);
  const sessionRef = useRef(0);
  const wasRecordingRef = useRef(false);

  // A new recording starts with a clean page.
  useEffect(() => {
    if (recording && !wasRecordingRef.current) {
      setWords(emptyLiveWords()); setPoints([]); setNotesStatus('idle');
      lastNotedIdRef.current = 0; lastNotesAtRef.current = 0;
    }
    wasRecordingRef.current = recording;
  }, [recording]);

  const active = enabled && recording && !paused && Boolean(stream);

  useEffect(() => {
    if (!enabled || !recording) { setStatus('off'); return; }
    if (paused) { setStatus('paused'); return; }
    if (!stream) return;

    let cancelled = false;
    let socket: WebSocket | null = null;
    let ctx: AudioContext | null = null;
    let nodes: AudioNode[] = [];
    let retries = 0;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;

    const stopAudio = () => {
      nodes.forEach(n => { try { n.disconnect(); } catch { /* already gone */ } });
      nodes = [];
      if (ctx) { void ctx.close().catch(() => undefined); ctx = null; }
    };

    const startAudio = (ws: WebSocket) => {
      const Ctor: typeof AudioContext =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new Ctor();
      void ctx.resume().catch(() => undefined);
      const source = ctx.createMediaStreamSource(stream);
      const processor = ctx.createScriptProcessor(4096, 1, 1);
      const silent = ctx.createGain();
      silent.gain.value = 0;
      const rate = ctx.sampleRate;
      processor.onaudioprocess = (event) => {
        if (ws.readyState !== WebSocket.OPEN) return;
        const pcm = toPcm16(event.inputBuffer.getChannelData(0), rate);
        if (pcm.length) ws.send(pcm.buffer as ArrayBuffer);
      };
      source.connect(processor); processor.connect(silent); silent.connect(ctx.destination);
      nodes = [source, processor, silent];
    };

    const lost = () => {
      stopAudio();
      if (cancelled) return;
      setStatus('unavailable');
      if (retries < MAX_RETRIES) {
        retries += 1;
        retryTimer = setTimeout(() => void connect(), 2000 * retries);
      }
    };

    const connect = async () => {
      if (cancelled) return;
      setStatus(current => (current === 'unavailable' ? current : 'connecting'));
      try {
        const { data, error } = await supabase.functions.invoke('assemblyai-token');
        if (cancelled) return;
        if (error || !data?.token) { lost(); return; }
        const session = ++sessionRef.current;
        const ws = new WebSocket(
          `wss://streaming.assemblyai.com/v3/ws?sample_rate=16000&encoding=pcm_s16le&format_turns=true&token=${encodeURIComponent(data.token)}`,
        );
        ws.binaryType = 'arraybuffer';
        socket = ws;
        ws.onopen = () => {
          if (cancelled) { ws.close(); return; }
          try { startAudio(ws); } catch (err) { console.warn('live words: audio could not start', err); ws.close(); }
        };
        ws.onmessage = (event) => {
          if (typeof event.data !== 'string') return;
          let message: unknown;
          try { message = JSON.parse(event.data); } catch { return; }
          const type = (message as { type?: string })?.type;
          if (type === 'Begin') { retries = 0; setStatus('live'); return; }
          if (type === 'Turn') setWords(prev => applyTurn(prev, message, secondsRef.current(), session));
        };
        ws.onclose = () => { if (socket === ws) { socket = null; lost(); } };
        ws.onerror = () => { /* onclose follows and handles it */ };
      } catch (err) {
        console.warn('live words unavailable', err);
        lost();
      }
    };

    void connect();

    return () => {
      cancelled = true;
      if (retryTimer) clearTimeout(retryTimer);
      stopAudio();
      const ws = socket; socket = null;
      if (ws) {
        try { if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type: 'Terminate' })); } catch { /* closing anyway */ }
        try { ws.close(); } catch { /* closing anyway */ }
      }
      setWords(prev => (prev.interim ? { ...prev, interim: '' } : prev));
    };
  }, [enabled, recording, paused, stream, retryKey]);

  const retry = useCallback(() => setRetryKey(k => k + 1), []);

  /** Asks for short notes of everything said since the last time. Returns at once if nothing is new. */
  const catchUp = useCallback(async () => {
    if (loadingRef.current) return;
    const fresh = segmentsAfter(wordsRef.current.segments, lastNotedIdRef.current);
    if (!fresh.length) return;
    loadingRef.current = true;
    setNotesStatus('loading');
    const at = secondsRef.current();
    lastNotesAtRef.current = at;
    try {
      const { data, error } = await supabase.functions.invoke('live-key-points', {
        body: { segments: fresh.map(s => ({ id: s.id, text: s.text })) },
      });
      if (error || !data) throw error ?? new Error('No reply');
      const nextId = (pointsRef.current[pointsRef.current.length - 1]?.id ?? 0) + 1;
      const added = validPoints(data.points, fresh.map(s => s.id), at, nextId);
      lastNotedIdRef.current = fresh[fresh.length - 1].id;
      if (added.length) setPoints(prev => [...prev, ...added]);
      setNotesStatus('idle');
    } catch (err) {
      console.warn('live notes paused', err);
      setNotesStatus('paused');
    } finally {
      loadingRef.current = false;
    }
  }, []);

  // Between taps, add points quietly about once a minute while words keep arriving.
  useEffect(() => {
    if (!active || notesStatus === 'paused') return;
    const last = words.segments[words.segments.length - 1];
    if (!last || last.id <= lastNotedIdRef.current) return;
    if (secondsRef.current() - lastNotesAtRef.current >= AUTO_NOTES_SECONDS) void catchUp();
  }, [active, words.segments, notesStatus, catchUp]);

  return { segments: words.segments, interim: words.interim, status, points, notesStatus, catchUp, retry };
}
