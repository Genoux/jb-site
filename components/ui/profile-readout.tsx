import { StatusDot } from "./status-dot";

export type ProfileEntry = { key: string; value: string; signal?: boolean };

type ProfileReadoutProps = {
  host: string;
  entries: ProfileEntry[];
};

export function ProfileReadout({ host, entries }: ProfileReadoutProps) {
  return (
    <div className="flex flex-col gap-4 text-sm leading-[1.6]">
      <div>
        <p className="font-medium">{host}</p>
        <p aria-hidden="true" className="text-line-strong">
          {"─".repeat(host.length)}
        </p>
      </div>
      <dl className="grid grid-cols-[7.5rem_1fr] gap-x-4 gap-y-1.5 sm:grid-cols-[9rem_1fr]">
        {entries.map((entry) => (
          <div key={entry.key} className="contents">
            <dt className="text-muted">{entry.key}</dt>
            <dd className="flex items-center gap-2.5">
              {entry.signal && <StatusDot />}
              {entry.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
