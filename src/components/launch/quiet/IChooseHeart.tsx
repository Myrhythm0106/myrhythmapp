import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Heart, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getDailyStatement, getNextStatement, todayStorageKey } from '@/data/iChooseStatements';
import { IChoosePickerSheet } from './IChoosePickerSheet';
import { IChooseShareSheet } from './IChooseShareSheet';

export function IChooseHeart() {
  const [statement, setStatement] = useState<string>('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    const key = todayStorageKey();
    const saved = localStorage.getItem(key);
    setStatement(saved ?? getDailyStatement());
  }, []);

  const persist = (s: string) => {
    localStorage.setItem(todayStorageKey(), s);
    setStatement(s);
  };

  const handleCycle = () => persist(getNextStatement(statement || getDailyStatement()));
  const handleUseTodays = () => persist(getDailyStatement());
  const handlePick = (s: string) => persist(s);

  if (!statement) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="launch-card relative overflow-hidden rounded-3xl p-8 md:p-12"
        style={{
          background: 'var(--gradient-sunrise)',
        }}
      >
        {/* Soft glow accents */}
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-brand-orange-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 w-80 h-80 rounded-full bg-brand-orange-500/10 blur-3xl" />

        <div className="relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-launch-ivory/80 text-launch-ink text-xs font-medium mb-5">
            <Heart className="h-3 w-3" />
            Today's choice
          </div>
          <motion.h2
            key={statement}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-3xl md:text-5xl leading-tight text-launch-ink-deep max-w-3xl mx-auto"
          >
            {statement}
          </motion.h2>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-7">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCycle}
              className="text-launch-ink hover:bg-launch-teal/10 hover:text-launch-ink"
              aria-label="Show me a different statement"
            >
              <RefreshCw className="h-4 w-4 mr-1.5" /> New one
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setPickerOpen(true)}
              className="text-launch-ink hover:bg-launch-teal/10 hover:text-launch-ink"
              aria-label="Choose my own statement"
            >
              Choose my own
            </Button>
            <Button
              size="sm"
              onClick={() => setShareOpen(true)}
              className="bg-brand-orange-500 text-primary-foreground hover:bg-brand-orange-600 min-h-[44px] px-4 font-semibold"
              aria-label="Share today's choice with someone"
            >
              <Send className="h-4 w-4 mr-1.5" /> Share with someone
            </Button>
          </div>
        </div>
      </motion.div>

      <IChoosePickerSheet
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onPick={handlePick}
        onUseTodays={handleUseTodays}
      />

      <IChooseShareSheet
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        statement={statement}
      />
    </>
  );
}
