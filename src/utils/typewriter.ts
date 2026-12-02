export function playTextWriter(text: HTMLElement, duration = 1400): void {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const maskImage = 'linear-gradient(90deg, #000 46%, transparent 54%)';

  if (
    motion.matches ||
    document.visibilityState !== 'visible' ||
    text.getClientRects().length !== 1 ||
    typeof text.animate !== 'function' ||
    !CSS.supports('mask-image', maskImage)
  ) {
    return;
  }

  const mask = {
    maskImage,
    maskSize: '240% 100%',
    maskRepeat: 'no-repeat',
  };

  const animation = text.animate(
    [
      { ...mask, maskPosition: '100% 0' },
      { ...mask, maskPosition: '0% 0' },
    ],
    { duration, easing: 'cubic-bezier(0.26, 0.66, 0.56, 1)' },
  );

  const stop = () => animation.cancel();
  const cleanup = () => motion.removeEventListener('change', stop);

  motion.addEventListener('change', stop);
  void animation.finished.then(cleanup, cleanup);
}
