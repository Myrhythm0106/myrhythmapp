import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Compass, Anchor, Target, Briefcase, Zap, Waves, ArrowRight, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { LaunchPageHeader } from '@/components/launch/LaunchPageHeader';
import { setResumePoint } from '@/launch/onboarding/resumePoint';
import { useLaunchStartingStyle } from '@/launch/onboarding/useLaunchStartingStyle';
import { useAuth } from '@/hooks/useAuth';
import { LaunchFirstWelcome } from '@/components/launch/LaunchFirstWelcome';

/** Everyone MyRhythm is built for, all shown up front so I can see myself straight away. */
const userTypes = [
  {
    id: 'brain-injury',
    title: "I'm rebuilding after a brain injury or brain change",
    definition: 'Brain injury, stroke, long COVID, MS or memory changes, getting back to home and family.',
    icon: Compass,
    color: 'bg-launch-ink',
    iconColor: 'text-launch-cream',
  },
  {
    id: 'return-to-work',
    title: "I'm returning to work",
    definition: 'After injury, illness or time away, pacing my hours and protecting my energy.',
    icon: Briefcase,
    color: 'bg-launch-teal',
    iconColor: 'text-launch-cream',
  },
  {
    id: 'executive',
    title: 'I lead a busy working life',
    definition: 'Back-to-back meetings, promises to many people, and no room for dropped commitments.',
    icon: Target,
    color: 'bg-brand-orange-500',
    iconColor: 'text-launch-cream',
  },
  {
    id: 'adhd',
    title: 'I have ADHD or a busy mind',
    definition: 'Out of sight, out of mind, and starting is the hardest part.',
    icon: Zap,
    color: 'bg-launch-gold',
    iconColor: 'text-launch-ink-deep',
  },
  {
    id: 'everyday',
    title: "I'm stressed or overwhelmed",
    definition: 'Running on empty, small decisions feel big, and holding it all feels heavy.',
    icon: Waves,
    color: 'bg-launch-moss',
    iconColor: 'text-launch-cream',
  },
  {
    id: 'student',
    title: "I'm studying or learning",
    definition: 'Lectures, seminars, deadlines and revision, keeping track of what matters and following through.',
    icon: GraduationCap,
    color: 'bg-launch-teal',
    iconColor: 'text-launch-cream',
  },
  {
    id: 'caregiver',
    title: 'I support someone I care about',
    definition: 'Family carer, partner, adult child or friend, helping without losing my own day.',
    icon: Anchor,
    color: 'bg-launch-ink-deep',
    iconColor: 'text-launch-gold',
  },
];

export default function LaunchUserType() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const afterSnapshot = searchParams.get('after') === 'snapshot';
  const fromSettings = searchParams.get('from') === 'settings';
  const [picked, setPicked] = React.useState(false);

  React.useEffect(() => {
    if (!afterSnapshot) setResumePoint('/launch/user-type');
  }, [afterSnapshot]);

  const { style, chooseStyle } = useLaunchStartingStyle();
  const { user } = useAuth();
  const firstName = ((user?.user_metadata as { name?: string } | undefined)?.name ?? '').split(' ')[0];

  const finishPersonalisation = () => {
    localStorage.setItem('myrhythm_make_it_yours_seen', '1');
    localStorage.removeItem('myrhythm_intent');
    navigate(fromSettings ? '/launch/settings' : '/launch/home?welcome=1');
  };

  // After choosing who it's for: a short welcome (once), then the questions.
  const continueSetup = () => {
    if (afterSnapshot) {
      finishPersonalisation();
      return;
    }
    // Straight on to the assessment gateway: Quick, Full or later.
    navigate('/launch/assessment?first=1');
  };

  const handleSelect = (userTypeId: string) => {
    localStorage.setItem('myrhythm_user_type', userTypeId);
    localStorage.setItem('myrhythm_starting_point_seen', '1');
    localStorage.setItem('myrhythm_make_it_yours_seen', '1');
    continueSetup();
  };

  const notSure = () => {
    if (!afterSnapshot) localStorage.removeItem('myrhythm_user_type');
    localStorage.setItem('myrhythm_starting_point_seen', '1');
    localStorage.setItem('myrhythm_make_it_yours_seen', '1');
    continueSetup();
  };

  if (picked && user && style === null) {
    return (
      <div className="h-full min-h-0 overflow-y-auto bg-launch-cream-light pt-safe pb-safe px-safe">
        <LaunchFirstWelcome
          name={firstName}
          onChoose={(next) => {
            chooseStyle(next);
            navigate(next === 'explore' ? '/launch/home' : '/launch/assessment?first=1');
          }}
        />
      </div>
    );
  }

  return (
    <div className="h-full min-h-0 bg-launch-cream-light flex flex-col pt-safe pb-safe px-safe">
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain py-6 px-4 pb-10">
        <div className="max-w-4xl mx-auto">
          <LaunchPageHeader fallbackPath={fromSettings ? '/launch/settings' : '/launch/register'} />
          

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-launch-ink mb-3 font-display">
              {firstName ? `Welcome, ${firstName}. ` : ''}What brings you to MyRhythm?
            </h1>
            <p className="text-lg text-launch-ink-deep max-w-xl mx-auto">
              Choose the one that fits you best today. It tailors your examples, and every part of MyRhythm stays open to you.
            </p>
          </motion.div>

          <ul className="grid md:grid-cols-2 gap-3 mb-6" aria-label="Who MyRhythm is for">
            {userTypes.map((type, index) => (
              <motion.li
                key={type.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                
              >
                <Button
                  variant="outline"
                  className="h-auto min-h-14 w-full whitespace-normal rounded-2xl p-4 text-left transition-all duration-300 border-2 border-launch-gold/30 hover:border-launch-gold hover:shadow-lg bg-launch-ivory"
                  onClick={() => handleSelect(type.id)}
                >
                  <span className="flex w-full items-start gap-4">
                    <span className={`w-11 h-11 ${type.color} rounded-xl flex items-center justify-center flex-shrink-0 ring-1 ring-launch-gold/30`}>
                      <type.icon className={`h-5 w-5 ${type.iconColor}`} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-launch-ink-deep mb-1 text-lg leading-snug">{type.title}</span>
                      <span className="block text-base font-normal text-launch-ink-deep/80 leading-relaxed">{type.definition}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-launch-ink mt-1" aria-hidden="true" />
                  </span>
                </Button>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex-shrink-0 px-4 py-3 bg-launch-cream-light border-t border-launch-gold/10">
        <div className="text-center space-y-1">
          <Button
            variant="ghost"
            onClick={notSure}
            className="min-h-14 whitespace-normal text-base text-launch-ink-deep underline underline-offset-4"
          >
            {fromSettings ? 'Back to Settings' : afterSnapshot ? 'Not now, go to Home' : "Not sure? Carry on"}
          </Button>
          <p className="text-base leading-relaxed text-launch-ink-deep">You can change this any time in Settings.</p>
        </div>
      </div>
    </div>
  );
}
