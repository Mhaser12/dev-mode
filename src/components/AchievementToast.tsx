import { AnimatePresence, motion } from 'framer-motion';
import { Award, X } from 'lucide-react';
import type { AchievementDef } from '../data/devmodeV2Data';

interface AchievementToastProps {
  achievement: AchievementDef | null;
  unlockedCount: number;
  totalCount: number;
  onDismiss: () => void;
}

export function AchievementToast({
  achievement,
  unlockedCount,
  totalCount,
  onDismiss,
}: AchievementToastProps) {
  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-[96] flex w-[calc(100vw-2.5rem)] max-w-sm items-start gap-3 border border-[#C6FF00] bg-[#111111] p-4 shadow-[5px_5px_0_0_rgba(198,255,0,0.28)]"
        >
          <span
            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center ${
              achievement.accent === 'orange'
                ? 'bg-[#FF4D00] text-[#090909]'
                : 'bg-[#C6FF00] text-[#090909]'
            }`}
          >
            <Award size={16} aria-hidden="true" />
          </span>

          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#929292] tabular-nums">
              Achievement Unlocked · {unlockedCount}/{totalCount}
            </p>
            <p className="mt-0.5 font-display text-2xl font-black uppercase leading-none text-[#F5F3EE]">
              {achievement.title}
            </p>
            <p className="mt-1 text-xs text-[#C8C6BE]">{achievement.description}</p>
          </div>

          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss achievement notification"
            className="text-[#929292] transition-colors hover:text-[#F5F3EE]"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
