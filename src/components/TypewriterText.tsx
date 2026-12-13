import { useState, useEffect, useRef } from 'react';

interface TypewriterTextProps {
  text: string;
  className?: string;
  speedMs?: number;
  startDelayMs?: number;
  active?: boolean;
  triggerOnView?: boolean;
  showCursor?: boolean;
  hideCursorOnComplete?: boolean;
  cursorColorClass?: string;
  onComplete?: () => void;
}

export default function TypewriterText({
  text,
  className = '',
  speedMs = 24,
  startDelayMs = 0,
  active = true,
  triggerOnView = false,
  showCursor = true,
  hideCursorOnComplete = true,
  cursorColorClass = 'bg-[#168DDA]',
  onComplete,
}: TypewriterTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [inView, setInView] = useState(!triggerOnView || prefersReducedMotion);
  const [count, setCount] = useState(prefersReducedMotion ? text.length : 0);
  const [done, setDone] = useState(prefersReducedMotion);
  const completedRef = useRef(prefersReducedMotion);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!triggerOnView || inView) return;
    const node = containerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [triggerOnView, inView]);

  useEffect(() => {
    if (!active || !inView || done) return;

    let intervalId: number | undefined;
    const delayTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setCount((prev) => (prev + 1 >= text.length ? text.length : prev + 1));
      }, speedMs);
    }, startDelayMs);

    return () => {
      window.clearTimeout(delayTimer);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [active, inView, done, speedMs, startDelayMs, text.length]);

  useEffect(() => {
    if (count >= text.length && !done) {
      setDone(true);
    }
  }, [count, text.length, done]);

  useEffect(() => {
    if (done && !completedRef.current) {
      completedRef.current = true;
      onCompleteRef.current?.();
    }
  }, [done]);

  const cursorVisible = showCursor && active && inView && (!done || !hideCursorOnComplete);
  const tokens = text.split(/(\s+)/);
  let globalIndex = 0;

  return (
    <span ref={containerRef} className={`relative inline ${className}`}>
      {tokens.map((token, tokenIdx) => {
        if (!token) return null;
        const tokenChars = Array.from(token);
        const startIdx = globalIndex;
        globalIndex += tokenChars.length;
        const isWhitespace = /^\s+$/.test(token);

        return (
          <span key={tokenIdx} className={isWhitespace ? undefined : 'whitespace-nowrap'}>
            {tokenChars.map((char, charIdx) => {
              const idx = startIdx + charIdx;
              const isRevealed = idx < count;
              const showCursorBefore = cursorVisible && idx === count;
              return (
                <span key={idx}>
                  {showCursorBefore && (
                    <span
                      aria-hidden="true"
                      className="relative inline-block w-0 overflow-visible align-baseline"
                    >
                      <span
                        className={`pointer-events-none absolute bottom-[0.06em] left-0 h-[0.82em] w-[3px] ${cursorColorClass} animate-pulse`}
                      />
                    </span>
                  )}
                  <span
                    className={
                      isRevealed
                        ? 'opacity-100 transition-opacity duration-75'
                        : 'opacity-0'
                    }
                  >
                    {char}
                  </span>
                </span>
              );
            })}
          </span>
        );
      })}
      {cursorVisible && count >= globalIndex && (
        <span
          aria-hidden="true"
          className="relative inline-block w-0 overflow-visible align-baseline"
        >
          <span
            className={`pointer-events-none absolute bottom-[0.06em] left-[2px] h-[0.82em] w-[3px] ${cursorColorClass} animate-pulse`}
          />
        </span>
      )}
    </span>
  );
}
