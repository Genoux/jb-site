import { RiseMask } from "./rise-mask";

export type ProfileEntry = { key: string; value: string };

type ProfileReadoutProps = {
  entries: ProfileEntry[];
  revealFrom: number;
};

export function ProfileReadout({ entries, revealFrom }: ProfileReadoutProps) {
  return (
    <dl className="border-t border-line text-sm">
      {entries.map((entry, entryIndex) => (
        <div key={entry.key} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3 sm:grid-cols-[9rem_1fr]">
          <dt className="text-muted">
            <RiseMask block index={revealFrom + entryIndex}>
              {entry.key}
            </RiseMask>
          </dt>
          <dd>
            <RiseMask block index={revealFrom + entryIndex}>
              {entry.value}
            </RiseMask>
          </dd>
        </div>
      ))}
    </dl>
  );
}
