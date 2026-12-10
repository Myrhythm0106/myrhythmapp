/**
 * The starting paths and what the Quick and Full assessments focus on for each.
 * One source for the path picker and the assessment gateway; wording speaks to "you".
 */
export type PathId = 'brain-injury' | 'return-to-work' | 'executive' | 'adhd' | 'everyday' | 'student' | 'caregiver';

export interface PathFocus {
  quick: string;
  full: string;
}

export const PATH_FOCUS: Record<PathId, PathFocus> = {
  'brain-injury': {
    quick: 'How long you can focus before tiredness sets in, your clearest time of day, and who you want alongside you.',
    full: 'Noise and busy places, notes from your care team, and a steady pace for rebuilding.',
  },
  'return-to-work': {
    quick: 'Your safe working hours each day, the gaps you need between meetings, and the time you protect.',
    full: 'Pacing your stamina at work, what your employer expects, and energy left for home.',
  },
  executive: {
    quick: 'Your best hours for deep work, the hours for meetings, and how you track what others owe you.',
    full: 'When decisions start to tire you, how you close the day, and the commitments you carry.',
  },
  adhd: {
    quick: 'Where tasks stall, starting or finishing, how much time to allow, and the size of each step.',
    full: 'Who keeps you on track, what pulls your attention, and how you like to mark a win.',
  },
  everyday: {
    quick: 'How much you can take on in one day, lighter days, and the breathing space you need.',
    full: 'Sleep and tiredness, how much you have left to give, and where to say no.',
  },
  student: {
    quick: 'Your clearest hours for studying, the length of study blocks that suits you, and how you keep track of deadlines.',
    full: 'Your study routine, rest between sessions, shared coursework and the support you want around exams.',
  },
  caregiver: {
    quick: 'Sharing the diary or helping with it, how you want to hear about things, and time kept for you.',
    full: 'How you are coping, your own boundaries, and how your circle works together.',
  },
};

const NEUTRAL: PathFocus = {
  quick: 'Your clearest time of day, how long you like to focus, and what slips most.',
  full: 'Every part of your day: energy, sleep, mindset, support and what matters most to you.',
};

export function pathFocus(id: string | null | undefined): PathFocus {
  return (id && PATH_FOCUS[id as PathId]) || NEUTRAL;
}
