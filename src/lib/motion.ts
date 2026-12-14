/** The reduced-motion media query, shared by the hooks and the one-off checks. */
export const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

/** Whether the visitor asks for reduced motion right now; false outside a browser. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.(reducedMotionQuery).matches === true
  );
}
