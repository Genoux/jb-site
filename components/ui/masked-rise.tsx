type MaskedRiseProps = {
  children: React.ReactNode;
  index: number;
};

// The padding/negative margin pair keeps descenders inside the mask without shifting the line box.
export function MaskedRise({ children, index }: MaskedRiseProps) {
  return (
    <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
      <span className="rise-in inline-block" style={{ "--rise-index": index } as React.CSSProperties}>
        {children}
      </span>
    </span>
  );
}
