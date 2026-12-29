/**
 * Live words and key points shown while a recording continues.
 * Held on screen only: nothing here is saved, and the saved transcript
 * made after Stop stays the authoritative record.
 */
export interface LiveSegment { id: number; turn: number; text: string; atSeconds: number }
export interface KeyPoint { id: number; text: string; sourceIds: number[]; atSeconds: number }
export interface LiveWordsState { segments: LiveSegment[]; interim: string; nextId: number }

export const emptyLiveWords = (): LiveWordsState => ({ segments: [], interim: '', nextId: 1 });

/** Applies one streaming message. Finished turns become segments; unfinished words stay provisional. */
export function applyTurn(state: LiveWordsState, message: unknown, atSeconds: number, session = 0): LiveWordsState {
  const m = message && typeof message === 'object' ? message as Record<string, unknown> : {};
  if (m.type !== 'Turn' || typeof m.transcript !== 'string') return state;
  const text = m.transcript.trim();
  if (!m.end_of_turn) return { ...state, interim: text };
  if (!text) return { ...state, interim: '' };
  // Turn numbers restart with each connection, so keep them distinct per session.
  const turn = session * 100000 + (typeof m.turn_order === 'number' ? m.turn_order : -state.nextId);
  const existing = state.segments.findIndex(s => s.turn === turn);
  if (existing >= 0) {
    // The tidied version of a turn replaces its first version, keeping its place.
    const segments = state.segments.slice();
    segments[existing] = { ...segments[existing], text };
    return { ...state, segments, interim: '' };
  }
  return {
    segments: [...state.segments, { id: state.nextId, turn, text, atSeconds }],
    interim: '',
    nextId: state.nextId + 1,
  };
}

export const segmentsAfter = (segments: LiveSegment[], lastId: number) => segments.filter(s => s.id > lastId);

/** The words from the last few minutes, oldest first. */
export function recentSegments(segments: LiveSegment[], nowSeconds: number, windowSeconds = 180) {
  return segments.filter(s => s.atSeconds >= nowSeconds - windowSeconds);
}

/** Keeps only short points that name words actually heard; a point without a source is dropped. */
export function validPoints(raw: unknown, allowedIds: number[], atSeconds: number, firstId: number, max = 5): KeyPoint[] {
  const list = Array.isArray(raw) ? raw : [];
  const allowed = new Set(allowedIds);
  const points: KeyPoint[] = [];
  for (const item of list) {
    if (points.length >= max) break;
    const p = item && typeof item === 'object' ? item as Record<string, unknown> : {};
    const text = typeof p.text === 'string' ? p.text.trim() : '';
    const ids = Array.isArray(p.source_ids) ? p.source_ids.filter((n): n is number => typeof n === 'number' && allowed.has(n)) : [];
    if (!text || ids.length === 0) continue;
    points.push({ id: firstId + points.length, text: text.slice(0, 220), sourceIds: [...new Set(ids)], atSeconds });
  }
  return points;
}

/** Says how recent the words on screen are, so nobody assumes they include the last sentence. */
export function freshnessLabel(nowSeconds: number, lastWordsAt: number | null) {
  if (lastWordsAt === null) return 'No words yet';
  const gap = Math.max(0, Math.round(nowSeconds - lastWordsAt));
  if (gap < 10) return 'Up to a few seconds ago';
  if (gap < 60) return `Up to ${Math.round(gap / 10) * 10} seconds ago`;
  const minutes = Math.round(gap / 60);
  return `Up to ${minutes} minute${minutes === 1 ? '' : 's'} ago`;
}

export function clock(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

/** Converts microphone samples to the 16 kHz 16-bit format the live service accepts. */
export function toPcm16(input: Float32Array, inputRate: number, outputRate = 16000): Int16Array {
  if (!input.length || inputRate <= 0) return new Int16Array(0);
  const ratio = Math.max(1, inputRate / outputRate);
  const length = Math.floor(input.length / ratio);
  const out = new Int16Array(length);
  for (let i = 0; i < length; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.min(input.length, Math.max(start + 1, Math.floor((i + 1) * ratio)));
    let sum = 0;
    for (let j = start; j < end; j++) sum += input[j];
    const sample = Math.max(-1, Math.min(1, sum / (end - start)));
    out[i] = sample < 0 ? Math.round(sample * 0x8000) : Math.round(sample * 0x7fff);
  }
  return out;
}
