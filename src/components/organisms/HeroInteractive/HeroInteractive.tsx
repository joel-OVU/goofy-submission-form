import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CONTENT } from '../../../constants/content';
import { Section } from '../../atoms/Section/Section';
import { Typography } from '../../atoms/Typography/Typography';
import './HeroInteractive.css';

export const HeroInteractive: React.FC = () => {
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [isFleeing, setIsFleeing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const btnYesRef = useRef<HTMLButtonElement>(null);
  const btnNoRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const PROXIMITY = 130; // px
  const MARGIN = 28; // px
  const BTN_W = 130;
  const BTN_H = 52;
  const COOLDOWN = 300; // ms
  const isMovingRef = useRef(false);

  const handleSuccess = () => {
    setIsSuccess(true);
    // Set document title to include the leaf emoji
    document.title = 'Test test successful 🌿';
  };

  const flee = () => {
    if (isMovingRef.current) return;
    isMovingRef.current = true;

    setIsFleeing(true);
    
    // Choose a random safe position in the viewport
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    
    const yesRect = btnYesRef.current?.getBoundingClientRect();
    const cardRect = cardRef.current?.getBoundingClientRect();
    const pad = 56;

    let x = MARGIN;
    let y = MARGIN;
    let attempts = 0;
    let safe = false;

    while (attempts < 40 && !safe) {
      x = MARGIN + Math.random() * (vw - BTN_W - MARGIN * 2);
      y = MARGIN + Math.random() * (vh - BTN_H - MARGIN * 2);

      let overlapsYes = false;
      let overlapsCard = false;

      if (yesRect) {
        overlapsYes =
          x < yesRect.right + pad &&
          x + BTN_W > yesRect.left - pad &&
          y < yesRect.bottom + pad &&
          y + BTN_H > yesRect.top - pad;
      }

      if (cardRect) {
        overlapsCard =
          x < cardRect.right + pad &&
          x + BTN_W > cardRect.left - pad &&
          y < cardRect.bottom + pad &&
          y + BTN_H > cardRect.top - pad;
      }

      if (!overlapsYes && !overlapsCard) {
        safe = true;
      }
      attempts++;
    }

    // Clamp values just in case
    const clampedX = Math.max(MARGIN, Math.min(vw - BTN_W - MARGIN, x));
    const clampedY = Math.max(MARGIN, Math.min(vh - BTN_H - MARGIN, y));

    setPosition({ x: clampedX, y: clampedY });

    setTimeout(() => {
      setIsFleeing(false);
      isMovingRef.current = false;
    }, COOLDOWN);
  };

  // Proximity checks for desktop mouse movements
  useEffect(() => {
    if (isSuccess) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!btnNoRef.current) return;

      const rect = btnNoRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY);

      if (dist < PROXIMITY) {
        flee();
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isSuccess]);

  // Proximity checks for mobile touch movements
  useEffect(() => {
    if (isSuccess) return;

    const handleTouchMove = (e: TouchEvent) => {
      if (!btnNoRef.current) return;
      const touch = e.touches[0];

      const rect = btnNoRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dist = Math.hypot(touch.clientX - centerX, touch.clientY - centerY);

      if (dist < PROXIMITY) {
        flee();
      }
    };

    document.addEventListener('touchmove', handleTouchMove, { passive: true });
    return () => {
      document.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isSuccess]);

  // Handle window resizing to keep the button in view
  useEffect(() => {
    if (isSuccess || !position) return;

    const handleResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setPosition(prev => {
        if (!prev) return null;
        return {
          x: Math.max(MARGIN, Math.min(vw - BTN_W - MARGIN, prev.x)),
          y: Math.max(MARGIN, Math.min(vh - BTN_H - MARGIN, prev.y)),
        };
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isSuccess, position]);

  return (
    <Section id="run-test" className="relative flex justify-center items-center py-12 md:py-24">
      {/* Scattered floating background decals */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {['🌿', '🌸', '⭐', '🍀', '🌻', '🍃', '🌼', '🍄', '🌺', '🦋'].map((emoji, index) => (
          <span
            key={index}
            className="absolute text-3xl opacity-45 select-none animate-float"
            style={{
              top: `${[6, 8, 18, 12, 90, 94, 82, 86, 30, 28][index]}%`,
              left: `${[4, 94, 14, 82, 8, 95, 84, 22, 2, 97][index]}%`,
              animationDelay: `${index * 0.3}s`,
              animationDuration: `${5 + (index % 3) * 1.5}s`,
            }}
          >
            {emoji}
          </span>
        ))}
      </div>

      <div className="relative w-full max-w-lg z-10 flex justify-center min-h-[400px] items-center">
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="question-card"
              ref={cardRef}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-[28px] p-8 md:p-12 text-center w-full relative"
            >
              {/* Corner leaf accent */}
              <div className="absolute -top-4 right-6 text-3xl animate-wiggle pointer-events-none select-none">
                🍃
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[var(--color-primary-hover)] bg-[var(--color-primary)]/15 border border-[var(--color-primary)]/30 px-3.5 py-1.25 rounded-full mb-6">
                🌿 Village Notice Board
              </div>

              <Typography variant="h1" className="text-[var(--color-foreground)] font-black mb-8">
                {CONTENT.hero.title}
              </Typography>

              <hr className="border-t-2 border-dashed border-[var(--color-foreground)]/12 mb-8" />

              <div className="buttons-container flex gap-4 justify-center items-center">
                <button
                  ref={btnYesRef}
                  id="btn-yes"
                  onClick={handleSuccess}
                  className="inline-flex items-center justify-center gap-2 font-sans text-base font-extrabold text-white bg-[var(--color-primary)] border-2 border-[var(--color-primary-hover)] rounded-full px-8 py-3.5 shadow-md active-scale transition-all hover:bg-[var(--color-primary-hover)] hover:-translate-y-[2px]"
                >
                  ✅ Yes!
                </button>

                <button
                  ref={btnNoRef}
                  id="btn-no"
                  onTouchStart={(e) => {
                    e.preventDefault();
                    flee();
                  }}
                  className={`inline-flex items-center justify-center gap-2 font-sans text-base font-extrabold text-white bg-[var(--color-secondary)] border-2 border-[var(--color-secondary-hover)] rounded-full px-8 py-3.5 shadow-md transition-all hover:bg-[var(--color-secondary-hover)] ${
                    isFleeing ? 'fleeing' : ''
                  }`}
                  style={{
                    position: position ? 'fixed' : 'relative',
                    left: position ? `${position.x}px` : undefined,
                    top: position ? `${position.y}px` : undefined,
                    zIndex: position ? 200 : undefined,
                  }}
                >
                  🙈 No
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success-card"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 100 }}
              className="glass-card rounded-[28px] p-10 md:p-14 text-center w-full relative"
            >
              {/* Staggered flower confetti row */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-2xl tracking-widest whitespace-nowrap animate-fade-up select-none">
                🌸 🌿 ⭐ 🍀 🌼
              </div>

              <span className="text-6xl block mb-6 animate-pop" role="img" aria-label="celebration">
                🎉
              </span>

              <Typography variant="h2" className="text-[var(--color-foreground)] font-black mb-3">
                Test test successful
              </Typography>

              <p className="text-[var(--color-brown-light)] font-bold mb-6">
                Wonderful! The village cheers for you~ 🏡
              </p>

              <div className="flex gap-1.5 justify-center mb-6">
                {['⭐', '⭐', '⭐'].map((star, idx) => (
                  <span
                    key={idx}
                    className="text-2xl animate-pop"
                    style={{ animationDelay: `${0.3 + idx * 0.1}s` }}
                  >
                    {star}
                  </span>
                ))}
              </div>

              <span className="inline-block bg-[var(--color-primary)]/15 border-2 border-[var(--color-primary)]/40 text-[var(--color-primary-hover)] text-xs font-black tracking-wider uppercase px-4 py-1.5 rounded-full animate-fade-up">
                ✓ Status: Passed
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
};
