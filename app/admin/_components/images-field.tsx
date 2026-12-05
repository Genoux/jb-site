"use client";

import { Reorder } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { createImageUpload } from "../actions";
import { IMAGE_FORMATS, IMAGE_TYPES } from "../project-input";
import { Dialog, type DialogHandle } from "./dialog";
import { useToast } from "./toast";



type Upload = { id: string; preview: string };

type ImagesFieldProps = {
  images: string[];
  onChange: (change: (images: string[]) => string[]) => void;
  onRemove: (image: string) => void;
};

export function ImagesField({ images, onChange, onRemove }: ImagesFieldProps) {
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [previewed, setPreviewed] = useState<string | null>(null);
  const previewDialog = useRef<DialogHandle>(null);
  const showToast = useToast();

  const uploadFile = async (file: File) => {
    const upload = { id: crypto.randomUUID(), preview: URL.createObjectURL(file) };
    setUploads((current) => [...current, upload]);
    try {
      const { uploadUrl, url } = await createImageUpload(file.type);
      const response = await fetch(uploadUrl, { method: "PUT", body: file, headers: { "content-type": file.type } });
      if (!response.ok) throw new Error(`Storage answered ${response.status}`);
      onChange((current) => [...current, url]);
    } catch {
      showToast(`${file.name} did not upload. Try again.`, "error");
    } finally {
      setUploads((current) => current.filter((item) => item.id !== upload.id));
      URL.revokeObjectURL(upload.preview);
    }
  };

  const addFiles = (files: FileList | null) => {
    const accepted = Array.from(files ?? []).filter((file) => (IMAGE_TYPES as string[]).includes(file.type));
    if (files && accepted.length < files.length) showToast(`Only ${IMAGE_FORMATS} images`, "error");
    accepted.forEach(uploadFile);
  };

  const openPreview = (image: string) => {
    setPreviewed(image);
    previewDialog.current?.open();
  };

  return (
    <div className="flex flex-col gap-3">
      <label
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragOver(false);
          addFiles(event.dataTransfer.files);
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-1 rounded-[3px] border border-dashed px-6 py-8 text-center transition-colors duration-150 focus-within:border-fg",
          isDragOver ? "border-fg bg-cell-raised" : "border-line-strong hover:border-fg",
        )}
      >
        <span className="text-sm">Drop images here, or click to choose</span>
        <span className="text-xs text-muted">{IMAGE_FORMATS}. The first image is the cover.</span>
        <input
          type="file"
          accept={IMAGE_TYPES.join(",")}
          multiple
          className="sr-only"
          onChange={(event) => {
            addFiles(event.target.files);
            event.target.value = "";
          }}
        />
      </label>

      {(images.length > 0 || uploads.length > 0) && (
        <div className="overflow-x-auto pb-2">
          <Reorder.Group axis="x" values={images} onReorder={(order) => onChange(() => order)} layoutScroll className="flex w-max gap-3">
            {images.map((image, index) => (
              <Reorder.Item
                key={image}
                value={image}
                whileDrag={{ scale: 1.04, zIndex: 10 }}
                className="group relative h-28 w-44 shrink-0 cursor-grab overflow-hidden rounded-[3px] border border-line bg-bg active:cursor-grabbing"
              >
                <Image src={image} alt="" fill sizes="176px" className="pointer-events-none object-cover" draggable={false} />
                {index === 0 && (
                  <span className="absolute top-2 left-2 rounded-[2px] bg-bg/85 px-1.5 py-0.5 text-xs">Cover</span>
                )}
                <div className="absolute inset-x-0 bottom-0 flex justify-end gap-1 bg-linear-to-t from-bg/90 to-transparent p-2 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
                  <TileButton label="Preview" onClick={() => openPreview(image)}>
                    <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5Z M8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
                  </TileButton>
                  <TileButton label="Remove" onClick={() => onRemove(image)}>
                    <path d="M3 3l10 10M13 3 3 13" />
                  </TileButton>
                </div>
              </Reorder.Item>
            ))}
            {uploads.map((upload) => (
              <div key={upload.id} className="relative h-28 w-44 shrink-0 overflow-hidden rounded-[3px] border border-line">
                <Image src={upload.preview} alt="" fill unoptimized className="animate-pulse object-cover opacity-50" />
                <span className="absolute inset-0 flex items-center justify-center text-xs">Uploading…</span>
              </div>
            ))}
          </Reorder.Group>
        </div>
      )}

      <Dialog ref={previewDialog} title="Image preview" className="w-[min(100%-2rem,72rem)]">
        {previewed && (
          <div className="flex flex-col">
            <div className="relative aspect-video w-full bg-bg">
              <Image src={previewed} alt="" fill sizes="(width < 72rem) 100vw, 72rem" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-3">
              <span className="truncate text-xs text-muted">{previewed}</span>
              <form method="dialog">
                <button type="submit" className="text-sm text-muted hover:text-fg">
                  Close
                </button>
              </form>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}

type TileButtonProps = { label: string; onClick: () => void; children: React.ReactNode };

function TileButton({ label, onClick, children }: TileButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      onPointerDown={(event) => event.stopPropagation()}
      className="flex size-7 items-center justify-center rounded-[2px] bg-bg/85 text-fg hover:bg-fg hover:text-bg"
    >
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        {children}
      </svg>
    </button>
  );
}
