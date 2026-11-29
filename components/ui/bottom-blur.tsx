export function BottomBlur() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-20 h-24 bg-linear-to-t from-bg via-bg/60 to-transparent backdrop-blur-lg [mask-image:linear-gradient(to_top,black_30%,transparent)]"
    />
  );
}
