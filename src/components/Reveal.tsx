"use client";

import { MotionConfig, useAnimate } from "motion/react";
import { inView } from "motion";
import { useEffect, type ReactNode } from "react";

export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const EASE = [0.23, 1, 0.32, 1] as const;

/**
 * Scroll-triggered reveal: a short rise, once.
 * The server renders content visible, so nothing is lost without JavaScript.
 * After load, only blocks still below the fold are hidden, then revealed as they enter.
 * Under reduced motion they only fade.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const [scope, animate] = useAnimate<HTMLElement>();

  useEffect(() => {
    const el = scope.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return; // already on screen
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    animate(el, reduce ? { opacity: 0 } : { opacity: 0, y: 20 }, { duration: 0 });
    return inView(
      el,
      () => {
        animate(el, reduce ? { opacity: 1 } : { opacity: 1, y: 0 }, { duration: reduce ? 0.3 : 0.55, ease: EASE, delay });
      },
      { margin: "0px 0px -8% 0px", amount: 0.15 },
    );
  }, [animate, delay, scope]);

  return (
    // @ts-expect-error -- ref type differs per tag, all are HTMLElements
    <Tag ref={scope} className={className}>
      {children}
    </Tag>
  );
}
