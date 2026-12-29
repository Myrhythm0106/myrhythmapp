import React, { useState } from 'react';
import { Mic, FileText, CalendarDays, Check, Users, ArrowRight, ArrowLeft } from 'lucide-react';
import rhythmIllustration from '@/assets/rhythm-follow-through.png.asset.json';
import { usePractice, practiceDateLabel, practiceSource, type PracticeController } from '@/launch/onboarding/discoveryPractice';

type Example = { purpose: string; spokenWords: string; spokeWith: string; time: string };
const EXAMPLES: Record<string, Example> = {
  Clinic: { purpose: 'Call the clinic to confirm your appointment', spokenWords: 'Please call on Friday to confirm your appointment.', spokeWith: 'the nurse', time: '10:00' },
  Work: { purpose: 'Send the handover note to your manager', spokenWords: 'Please send the handover note on Friday.', spokeWith: 'your manager', time: '10:00' },
  Family: { purpose: 'Confirm the family plans for the weekend', spokenWords: 'Let’s confirm our weekend plans on Friday.', spokeWith: 'your family', time: '10:00' },
};
const STAGES = [
  { name: 'Record', icon: Mic, accent: 'act' },
  { name: 'Summary', icon: FileText, accent: 'act' },
  { name: 'Diary', icon: CalendarDays, accent: 'time' },
  { name: 'Done', icon: Check, accent: 'done' },
  { name: 'Circle', icon: Users, accent: 'people' },
];

/** Public fictional demo only. No recording, diary writes or messages. */
function Thread({ example, practice }: { example: Example; practice: PracticeController }) {
  const { state: { task: { stage, scheduled, done, shared, date, time }, before }, change, visitStage, undo } = practice;
  const current = STAGES[stage];
  const button = 'min-h-14 rounded-md px-4 py-3 text-base font-semibold';
  return <>
    <ol aria-label="Five connected steps" className="mb-4 grid grid-cols-5 gap-1 sm:gap-2">
      {STAGES.map(({ name, icon: Icon }, i) => <li key={name}>
        <button type="button" aria-label={`${i + 1}. ${name}`} aria-current={stage === i ? 'step' : undefined} onClick={() => visitStage(i)} className={`flex min-h-14 w-full flex-col items-center justify-center gap-1 rounded-lg border px-1 py-2 ${stage === i ? 'border-launch-teal bg-launch-teal/5 text-launch-ink-deep' : 'border-launch-gold/30 bg-white text-launch-ink'}`}>
          <span className="flex items-center gap-1 text-base"><span>{i + 1}</span><Icon className="h-5 w-5" aria-hidden="true" /></span>
          <span className="text-sm leading-snug sm:text-base">{name}</span>
        </button>
      </li>)}
    </ol>
    <div className={`launch-card launch-accent-${current.accent} p-5 sm:p-6`}>
      <p className="text-base font-semibold text-launch-teal">{stage + 1} of 5 · {current.name}</p>
      <h3 className="mt-2 text-xl font-semibold leading-snug text-launch-ink-deep">{stage === 0 ? 'You record the conversation' : example.purpose}</h3>
      {stage > 0 && <p className="mt-1 text-base text-launch-ink">{practiceSource(example.spokeWith)}</p>}
      <div className="mt-3 space-y-2.5 text-base leading-relaxed text-launch-ink">
        {stage === 0 && <><p><strong className="text-launch-ink-deep">What happens:</strong> You speak with {example.spokeWith} on Tuesday. With everyone’s permission, MyRhythm keeps what was said.</p><blockquote className="border-l-2 border-launch-gold pl-4 text-lg text-launch-ink-deep"><span className="block text-sm font-semibold text-launch-teal">What was said:</span>“{example.spokenWords}”</blockquote><p><strong className="text-launch-ink-deep">Practice note:</strong> This is a made-up example, so nothing is recorded here.</p></>}
        {stage === 1 && <><p><strong className="text-launch-ink-deep">What happens:</strong> MyRhythm pulls out the step you agreed to do, ready for you to check.</p><p className="rounded-lg bg-launch-paper p-3 font-semibold text-launch-ink-deep"><span className="text-launch-teal">Agreed step:</span> {example.purpose}. {practiceDateLabel(date)} at {time}.</p><p><strong className="text-launch-ink-deep">Your choice:</strong> You check it before anything goes into your day.</p></>}
        {stage === 2 && <><p className="text-lg font-semibold text-launch-teal">Suggested time: {practiceDateLabel(date)} at {time}</p><p><strong className="text-launch-ink-deep">How it is chosen:</strong> MyRhythm suggests a time based on how you answered the questions (such as your best time of day).</p><p><strong className="text-launch-ink-deep">Your choice:</strong> You can keep it, change it, or leave it out of your diary until you are ready.</p><p role="status" className="font-semibold text-launch-ink-deep"><span className="text-launch-teal">Status:</span> {scheduled ? 'Added to the sample diary.' : 'Nothing goes into your diary until you choose.'}</p></>}
        {stage === 3 && <><p className="font-semibold text-launch-teal">Status: {done ? 'Done. That step is closed.' : `${practiceDateLabel(date)} at ${time} · Reminder ready`}</p><p><strong className="text-launch-ink-deep">What happens:</strong> You get a reminder when it is time.</p><p><strong className="text-launch-ink-deep">Your choice:</strong> Tick it off when it is done, or move it to another day.</p><details className="border-t border-launch-gold/30"><summary className="flex min-h-14 cursor-pointer items-center font-semibold text-launch-teal">What was agreed?</summary><blockquote className="pb-3">“{example.spokenWords}”</blockquote></details></>}
        {stage === 4 && <><p><strong className="text-launch-ink-deep">Your choice:</strong> Optionally share this step with someone you trust, or keep it just for you.</p><button type="button" aria-pressed={shared} onClick={() => change({ shared: !shared })} className={`${button} w-full border border-launch-gold/50 text-left`}>{shared ? 'Sample sharing: On' : 'Sample sharing: Off'}</button><p role="status"><strong className="text-launch-ink-deep">Who sees it:</strong> {shared ? done ? 'Sample Circle view: this step is done.' : 'Sample Circle view: this step is still open.' : 'Only you see this step.'}</p><p><strong className="text-launch-ink-deep">Privacy:</strong> Nothing is sent here. In the app, you choose what each person sees and can switch it off any time.</p></>}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {stage > 0 && <button type="button" onClick={() => visitStage(stage - 1)} className={`${button} flex items-center gap-1 border border-launch-gold/40 text-launch-ink`}><ArrowLeft className="h-4 w-4" aria-hidden="true" />Back</button>}
        {stage === 2 && !scheduled ? <button type="button" onClick={() => change({ scheduled: true, stage: 3 })} className={`${button} bg-brand-orange-500 text-white`}>Add to sample diary</button> : stage === 3 && !done ? <button type="button" onClick={() => change({ done: true })} className={`${button} bg-brand-orange-500 text-white`}>Tick sample done</button> : stage < 4 && <button type="button" onClick={() => visitStage(stage + 1)} className={`${button} flex items-center gap-2 bg-brand-orange-500 text-white`}>{stage === 0 ? 'See the summary' : stage === 1 ? 'See the diary' : stage === 2 ? 'See the reminder' : 'See the Circle'}<ArrowRight className="h-4 w-4" aria-hidden="true" /></button>}
        {before && <button type="button" onClick={undo} className={`${button} text-launch-teal underline`}>Undo last change</button>}
        {stage === 2 && scheduled && <button type="button" onClick={() => change({ scheduled: false })} className={`${button} text-launch-teal underline`}>Undo schedule</button>}
        {stage === 3 && done && <button type="button" onClick={() => change({ done: false })} className={`${button} text-launch-teal underline`}>Undo done</button>}
      </div>
    </div>
  </>;
}

function LandingThread({ example, category }: { example: Example; category: string }) {
  const practice = usePractice(`landing:${category}`, example.time);
  return <><Thread example={example} practice={practice} /><p className="mt-3 text-base text-launch-ink">{practice.saved === false ? 'Practice saving is unavailable in this browser.' : practice.saved === true ? 'Saved in this browser for practice only.' : 'Practice only.'}</p></>;
}

export function LaunchConnectedPreview({ example, practice }: { example?: Example; practice?: PracticeController }) {
  const [category, setCategory] = useState('Clinic');
  return <section aria-label="One conversation, connected" className="font-worksans">
    <h2 className="font-instrument text-3xl leading-tight text-launch-ink-deep sm:text-4xl">One Conversation. Connected all the way through to done.</h2>
    <p className="mt-3 text-base leading-relaxed text-launch-ink">Record it. Check the summary. Pick or use a suggested time. Tick it off. Share with someone you trust, if you want.</p>
    <figure className="my-4">
      <img src={rhythmIllustration.url} alt="A conversation becomes a planned next step and follow-through." width={2160} height={720} className="mx-auto h-auto max-h-44 w-full object-contain" />
      <figcaption className="text-center text-base font-semibold text-launch-ink">The same agreement, from what was said to what gets done.</figcaption>
    </figure>
    {!example && <div role="group" aria-label="Choose a conversation" className="mb-4 grid grid-cols-3 gap-2">{Object.keys(EXAMPLES).map(name => <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)} className={`min-h-14 rounded-lg border-2 px-3 py-2 text-base font-semibold ${category === name ? 'border-launch-teal bg-white text-launch-ink-deep' : 'border-launch-gold/30 text-launch-ink'}`}>{name}</button>)}</div>}
    <div>{example && practice ? <Thread example={example} practice={practice} /> : <LandingThread key={category} category={category} example={example ?? EXAMPLES[category]} />}</div>
    <p className="mt-3 text-base leading-relaxed text-launch-ink">Fictional preview. Nothing is recorded, added to your diary or sent.</p>
  </section>;
}