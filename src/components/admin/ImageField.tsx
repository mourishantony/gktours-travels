"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { useFieldError } from "./AdminForm";

/**
 * Image input: upload a file (converted to WebP on the server), paste a URL,
 * or keep the current image. Submits `<name>File` and `<name>` (URL/path).
 */
export function ImageField({
  name = "image",
  label = "Image",
  defaultValue,
  hint,
  aspect = "4 / 3",
  uploadLabel = "Upload image",
}: {
  name?: string;
  label?: string;
  defaultValue?: string | null;
  hint?: string;
  /** Preview frame — match the shape used on the website so the crop is visible before saving. */
  aspect?: string;
  uploadLabel?: string;
}) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [preview, setPreview] = useState<string | null>(defaultValue || null);
  const fileRef = useRef<HTMLInputElement>(null);
  const error = useFieldError(name);

  useEffect(() => () => {
    if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
  }, [preview]);

  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-ink-800">{label}</span>
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative grid w-full shrink-0 place-items-center overflow-hidden rounded-xl border border-dashed border-ink-200 bg-sand-50 sm:w-60" style={{ aspectRatio: aspect }}>
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element -- local blob/remote previews
            <img src={preview} alt="" className="absolute inset-0 size-full object-cover" />
          ) : (
            <ImagePlus className="size-8 text-ink-300" aria-hidden="true" />
          )}
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <label className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-xl border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-900 hover:border-ink-900">
            <ImagePlus className="size-4" aria-hidden="true" /> {uploadLabel}
            <input
              ref={fileRef}
              type="file"
              name={`${name}File`}
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setPreview(URL.createObjectURL(f));
              }}
            />
          </label>
          <input
            type="text"
            name={name}
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (!fileRef.current?.files?.length) setPreview(e.target.value || null);
            }}
            placeholder="…or paste /images/… path or https:// URL"
            className="block w-full rounded-xl border border-ink-200 px-3.5 py-2.5 text-sm focus:border-ink-900 focus:ring-4 focus:ring-saffron-200/60 focus:outline-none"
          />
          {(url || preview) && (
            <button
              type="button"
              onClick={() => {
                setUrl("");
                setPreview(null);
                if (fileRef.current) fileRef.current.value = "";
              }}
              className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-red-600 hover:underline"
            >
              <Trash2 className="size-3.5" aria-hidden="true" /> Remove image
            </button>
          )}
          {error ? <p className="text-xs font-medium text-red-600">{error}</p> : <p className="text-xs text-ink-500">{hint ?? "JPG, PNG, WebP or AVIF up to 8 MB. Uploads are optimised automatically."}</p>}
        </div>
      </div>
    </div>
  );
}
