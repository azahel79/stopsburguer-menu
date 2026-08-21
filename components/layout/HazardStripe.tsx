type Props = {
  edge?: "top" | "bottom";
  className?: string;
};

/** The diagonal amber/black caution-tape bar used to bookend sections. */
export function HazardStripe({ edge = "top", className = "" }: Props) {
  const borderClass = edge === "top" ? "border-b-2" : "border-t-2";
  return (
    <div
      className={`h-hazard-stripe-width w-full hazard-stripe ${borderClass} border-black ${className}`}
      aria-hidden="true"
    />
  );
}
