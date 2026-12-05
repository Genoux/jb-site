"use client";

import { useRouter } from "next/navigation";
import { useRef, useTransition } from "react";
import { ADMIN_ROUTES } from "@/lib/site";
import { deleteProject } from "../actions";
import { Button } from "./button";
import { Dialog, type DialogHandle } from "./dialog";
import { useToast } from "./toast";

export function DeleteProjectButton({ id, title }: { id: string; title: string }) {
  const dialog = useRef<DialogHandle>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const showToast = useToast();

  const confirmDelete = () =>
    startTransition(async () => {
      await deleteProject(id);
      dialog.current?.close();
      showToast(`${title} deleted`);
      router.push(ADMIN_ROUTES.projects);
    });

  return (
    <>
      <Button tone="danger" onClick={() => dialog.current?.open()}>
        Delete
      </Button>
      <Dialog ref={dialog} title={`Delete ${title}`}>
        <div className="flex flex-col gap-2 p-6">
          <h2 className="text-lg">Delete {title}?</h2>
          <p className="text-sm text-muted">It leaves the site when you publish, along with its images. Until then, Discard brings it back.</p>
        </div>
        <div className="flex justify-end gap-2 border-t border-line px-6 py-4">
          <Button tone="quiet" onClick={() => dialog.current?.close()} disabled={isPending}>
            Cancel
          </Button>
          <Button tone="danger" onClick={confirmDelete} disabled={isPending}>
            {isPending ? "Deleting…" : "Delete project"}
          </Button>
        </div>
      </Dialog>
    </>
  );
}
