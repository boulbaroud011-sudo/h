"use client";

import Image from "next/image";
import { useRef, useState, useTransition } from "react";
import { removeProductImage, replaceProductImage } from "@/app/actions";

export default function Gallery({
  slug,
  images,
  name,
  admin,
}: {
  slug: string;
  images: string[];
  name: string;
  admin: boolean;
}) {
  const [active, setActive] = useState(0);
  const [pending, startTransition] = useTransition();
  const fileInputs = useRef<Record<number, HTMLInputElement | null>>({});

  function handleFileChange(index: number) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const formData = new FormData();
      formData.set("slug", slug);
      formData.set("index", String(index));
      formData.set("file", file);
      startTransition(async () => {
        await replaceProductImage(formData);
      });
    };
  }

  function handleAddImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.set("slug", slug);
    formData.set("index", String(images.length));
    formData.set("file", file);
    startTransition(async () => {
      await replaceProductImage(formData);
    });
  }

  function handleRemove(index: number) {
    if (images.length <= 1) return;
    const formData = new FormData();
    formData.set("slug", slug);
    formData.set("index", String(index));
    startTransition(async () => {
      await removeProductImage(formData);
      setActive(0);
    });
  }

  const current = images[Math.min(active, images.length - 1)];

  return (
    <div className={pending ? "opacity-70 transition" : "transition"}>
      <div className="relative aspect-square w-full overflow-hidden bg-[#efe8dd]">
        <Image src={current} alt={name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" priority />

        {admin && (
          <button
            type="button"
            onClick={() => fileInputs.current[active]?.click()}
            className="absolute bottom-3 right-3 flex items-center gap-2 bg-white/95 px-3 py-1.5 text-xs font-medium shadow"
          >
            Changer la photo
          </button>
        )}
        <input
          ref={(el) => {
            fileInputs.current[active] = el;
          }}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          onChange={handleFileChange(active)}
        />
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2">
        {images.map((img, i) => (
          <div key={img + i} className="group relative aspect-square overflow-hidden bg-[#efe8dd]">
            <button
              type="button"
              onClick={() => setActive(i)}
              className={`h-full w-full ${active === i ? "ring-2 ring-[#1c1c1a]" : ""}`}
            >
              <Image src={img} alt={`${name} ${i + 1}`} fill sizes="120px" className="object-cover" />
            </button>
            {admin && images.length > 1 && (
              <button
                type="button"
                onClick={() => handleRemove(i)}
                className="absolute right-1 top-1 hidden h-5 w-5 items-center justify-center bg-black/70 text-xs text-white group-hover:flex"
                aria-label="Supprimer cette photo"
              >
                ×
              </button>
            )}
          </div>
        ))}

        {admin && (
          <button
            type="button"
            onClick={() => document.getElementById("add-image-input")?.click()}
            className="flex aspect-square items-center justify-center border border-dashed border-line text-2xl text-foreground/40 hover:text-foreground"
            aria-label="Ajouter une photo"
          >
            +
          </button>
        )}
        {admin && (
          <input
            id="add-image-input"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="hidden"
            onChange={handleAddImage}
          />
        )}
      </div>
    </div>
  );
}
