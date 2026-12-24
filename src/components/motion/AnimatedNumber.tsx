import { cn } from '@/lib/utils';
import {
  motion,
  useInView,
  useReducedMotion,
  useSpring,
  useTransform,
  type SpringOptions,
} from 'motion/react';
import { useEffect, useRef } from 'react';

export interface AnimatedNumberProps {
  value: number;
  className?: string;
  springOptions?: SpringOptions;
  /** Format displayed rounded value (default: ru-RU locale). */
  format?: (val: number) => string;
  /** Animate from 0 on first viewport entry (default: true). */
  fromZero?: boolean;
}

/**
 * Spring-animated tabular number adapted from ibelick/motion-primitives.
 */
export function AnimatedNumber({
  value,
  className,
  springOptions = { bounce: 0, duration: 550 },
  format = (v) => Math.round(v).toLocaleString('ru-RU'),
  fromZero = true,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();

  const spring = useSpring(prefersReduced ? value : fromZero ? 0 : value, springOptions);
  const display = useTransform(spring, (current) => format(current));

  useEffect(() => {
    if (prefersReduced) {
      spring.jump(value);
      return;
    }
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, prefersReduced, spring, value]);

  return (
    <motion.span ref={ref} className={cn('inline-block tabular-nums', className)}>
      {prefersReduced ? format(value) : display}
    </motion.span>
  );
}
