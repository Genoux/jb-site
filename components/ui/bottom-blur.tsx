export function BottomBlur() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-20 h-12 bg-linear-to-t from-bg/70 to-transparent backdrop-blur-md [mask-image:linear-gradient(to_top,black,transparent)]"
    />
  );
}
