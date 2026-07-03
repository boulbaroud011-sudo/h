import Image from "next/image";
import StarRating from "./StarRating";
import type { Review } from "@/lib/types";

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="flex flex-col gap-3 border border-line bg-white/60 p-4">
      <div className="relative aspect-square w-full overflow-hidden bg-[#efe8dd]">
        <Image src={review.photo} alt={`Photo de ${review.author}`} fill sizes="300px" className="object-cover" />
      </div>
      <StarRating rating={review.rating} />
      <p className="text-sm leading-relaxed text-foreground/80">{review.comment}</p>
      <div className="mt-auto flex items-center justify-between text-xs text-foreground/50">
        <span className="font-medium text-foreground/70">{review.author}</span>
        <span>{review.date}</span>
      </div>
    </div>
  );
}
