import { cn } from "@/lib/cn";

type SVGDividerProps = {
  className?: string;
};

export function SVGDivider({ className }: SVGDividerProps) {
  return (
    <svg
      className={cn("h-14 w-full overflow-visible text-gold-300", className)}
      viewBox="0 0 520 86"
      fill="none"
      aria-hidden="true"
    >
      <path
        data-draw-path
        d="M28 43 C75 5 132 6 177 43 C205 67 235 67 260 43 C285 19 315 19 343 43 C388 80 445 81 492 43"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        data-draw-path
        d="M76 43 H205 M315 43 H444"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        data-draw-path
        d="M260 18 C246 30 246 56 260 68 C274 56 274 30 260 18Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="rgba(241, 215, 125, 0.12)"
      />
      <circle cx="260" cy="43" r="4.5" fill="currentColor" opacity="0.95" />
      <circle cx="228" cy="43" r="2" fill="currentColor" opacity="0.75" />
      <circle cx="292" cy="43" r="2" fill="currentColor" opacity="0.75" />
    </svg>
  );
}
