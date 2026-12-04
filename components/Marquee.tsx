const TEXT = "Chimney Sweeping + Biomass + Commercial + CCTV Inspections + Stove Installations + ";

function Row({ reverse, opacity }: { reverse?: boolean; opacity: number }) {
  return (
    <div
      className="flex w-max animate-marquee motion-reduce:animate-none"
      style={{ animationDirection: reverse ? "reverse" : "normal" }}
    >
      {[0, 1].map((k) => (
        <span
          key={k}
          className="font-heading pr-[0.3em] text-[clamp(56px,8vw,104px)] leading-[1.1] whitespace-nowrap"
          style={{ color: `rgba(255,255,255,${opacity})` }}
        >
          {TEXT + TEXT}
        </span>
      ))}
    </div>
  );
}

/** Two rows of oversized service names scrolling in opposite directions. Decorative. */
export function Marquee() {
  return (
    <div className="flex flex-col gap-1" aria-hidden>
      <Row opacity={1} />
      <Row reverse opacity={0.9} />
    </div>
  );
}
