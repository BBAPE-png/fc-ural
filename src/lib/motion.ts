import type { Transition } from 'motion/react';

/**
 * Primary editorial easing curve extracted verbatim from Figma Motion V2 (node 196:32).
 */
export const URAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Tactile spring for buttons, tabs, seats, and cart badge pops.
 */
export const TACTILE_SPRING: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 30,
  mass: 0.8,
};

/**
 * Smooth drawer slide-in / exit timing.
 */
export const DRAWER_TRANSITION: Transition = {
  duration: 0.36,
  ease: URAL_EASE,
};

/**
 * Standard hover/focus card choreography mirroring Figma Motion V2 (196:32).
 */
export const SQUAD_CARD_TRANSITION: Transition = {
  duration: 0.38,
  ease: URAL_EASE,
};

export const SQUAD_COLOR_TRANSITION: Transition = {
  duration: 0.32,
  ease: 'easeInOut',
};
