import "server-only";
import { sql } from "@/lib/db";

export async function hasUnpublishedChanges() {
  const [{ changed }] = (await sql`
    select exists (select * from projects except select * from published_projects)
        or exists (select * from published_projects except select * from projects)
        or exists (select * from copy_overrides except select * from published_copy_overrides)
        or exists (select * from published_copy_overrides except select * from copy_overrides)
        or exists (select * from profile except select * from published_profile) as changed`) as {
    changed: boolean;
  }[];
  return changed;
}
