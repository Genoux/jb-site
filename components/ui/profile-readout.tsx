import { StatusDot } from "./status-dot";

export type ProfileEntry = { key: string; value: string; signal?: boolean };

export function ProfileReadout({ entries }: { entries: ProfileEntry[] }) {
  return (
    <dl className="border-t border-line text-sm">
      {entries.map((entry) => (
        <div key={entry.key} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3 sm:grid-cols-[9rem_1fr]">
          <dt className="text-muted">{entry.key}</dt>
          <dd className="flex items-center gap-2.5">
            {entry.signal && <StatusDot />}
            {entry.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
