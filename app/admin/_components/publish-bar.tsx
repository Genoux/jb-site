"use client";

import { useRef, useTransition } from "react";
import { ADMIN_ROUTES } from "@/lib/site";
import { discardChanges, publishChanges } from "../publish-actions";
import { Button, ButtonLink } from "./button";
import { Dialog, type DialogHandle } from "./dialog";
import { useToast } from "./toast";

export function PublishBar() {
  const discardDialog = useRef<DialogHandle>(null);
  const [isPending, startTransition] = useTransition();
  const showToast = useToast();

  const publish = () =>
    startTransition(async () => {
      await publishChanges();
      showToast("Published. The site is up to date.");
    });

  const discard = () =>
    startTransition(async () => {
      await discardChanges();
      discardDialog.current?.close();
      showToast("Changes discarded");
    });

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-[4px] border border-line-strong bg-cell px-4 py-3">
      <span className="flex flex-1 items-center gap-2 text-sm">
        <span className="size-2 rounded-full bg-signal" />
        Unpublished changes. Visitors still see the last published version.
      </span>
      <ButtonLink href={ADMIN_ROUTES.preview} prefetch={false} target="_blank" tone="quiet">
        Preview
      </ButtonLink>
      <Button tone="quiet" onClick={() => discardDialog.current?.open()} disabled={isPending}>
        Discard
      </Button>
      <Button tone="primary" onClick={publish} disabled={isPending}>
        {isPending ? "Working…" : "Publish"}
      </Button>
      <Dialog ref={discardDialog} title="Discard changes">
        <div className="flex flex-col gap-2 p-6">
          <h2 className="text-lg">Discard every change?</h2>
          <p className="text-sm text-muted">Projects and copy go back to what the site shows now. This cannot be undone.</p>
        </div>
        <div className="flex justify-end gap-2 border-t border-line px-6 py-4">
          <Button tone="quiet" onClick={() => discardDialog.current?.close()} disabled={isPending}>
            Cancel
          </Button>
          <Button tone="danger" onClick={discard} disabled={isPending}>
            {isPending ? "Discarding…" : "Discard changes"}
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
