import type { SpringConfig } from "remotion";

const base: SpringConfig = {
  damping: 200,
  stiffness: 100,
  mass: 1,
  overshootClamping: false,
};

/** Smooth — no bounce. UI reveals, panels sliding in. */
export const smooth: SpringConfig = { ...base, damping: 200 };

/** Snappy — very slight bounce. Buttons, badges, tab indicators. */
export const snappy: SpringConfig = { ...base, damping: 20, stiffness: 200 };

/** Bouncy — playful entrance. Success toasts, Pokémon card, dropdowns. */
export const bouncy: SpringConfig = { ...base, damping: 8 };

/** Heavy — slow, weighty. Large panels. */
export const heavy: SpringConfig = { ...base, damping: 15, stiffness: 80, mass: 2 };
