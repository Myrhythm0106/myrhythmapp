import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CONVERSATION_FORMATS, conversationFormat, type ConversationFormat } from './conversationFormat';
import { ChevronDown } from 'lucide-react';

export function ConversationNotes({ notes, format, onNotesChange, onFormatChange, disabled = false }: {
  notes: string; format: ConversationFormat; onNotesChange: (value: string) => void;
  onFormatChange: (value: ConversationFormat) => void; disabled?: boolean;
}) {
  return <details className="mx-auto my-5 max-w-xl rounded-xl border border-launch-gold/30 bg-card p-4 text-left">
    <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-2 text-base font-semibold text-launch-ink">My own notes <ChevronDown className="h-4 w-4 shrink-0" /></summary>
    <p className="mb-4 text-base leading-relaxed text-launch-ink">Write anything you want to keep. Your notes save with the recording, separately from the words spoken and suggested steps.</p>
    <label htmlFor="conversation-format" className="mb-2 block text-base font-medium">Summary style</label>
    <Select value={format} onValueChange={value => onFormatChange(conversationFormat(value))} disabled={disabled}>
      <SelectTrigger id="conversation-format" className="mb-4 min-h-14 text-base"><SelectValue /></SelectTrigger>
      <SelectContent>{Object.entries(CONVERSATION_FORMATS).map(([value, item]) => <SelectItem key={value} value={value} className="min-h-14 text-base">{item.label}</SelectItem>)}</SelectContent>
    </Select>
    <label htmlFor="conversation-notes" className="mb-2 block text-base font-medium">My notes (optional)</label>
    <textarea id="conversation-notes" value={notes} onChange={event => onNotesChange(event.target.value)} disabled={disabled} rows={5} className="w-full rounded-md border border-launch-gold/40 bg-background p-3 text-base leading-relaxed" />
    <p className="mt-2 text-base text-muted-foreground">The format changes review headings, not what was said or what goes into your diary.</p>
  </details>;
}