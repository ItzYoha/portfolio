import { Reveal } from "@/components/Reveal";
import TechText from "@/components/TechText";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  headline: string;
  subtitle?: string;
  className?: string;
}

function toDisplayTitle(value: string) {
  return value
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function SectionHeader({
  index,
  eyebrow,
  headline,
  subtitle,
  className = "mb-14 md:mb-16",
}: SectionHeaderProps) {
  const displayTitle = toDisplayTitle(eyebrow);

  return (
    <Reveal className={className}>
      <div className="mb-2 flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-[#A3A3A3] uppercase">
        <span className="font-medium text-[#E11D48]">{index}</span>
        <span className="h-px w-8 bg-[#262626]" aria-hidden="true" />
        <span>SECTION</span>
      </div>

      <h2 className="sr-only">
        {displayTitle} — {headline}
      </h2>

      <div className="relative -ml-[5%] h-[78px] w-[105%] max-w-3xl sm:h-[94px] lg:h-[106px]">
        <TechText
          text={displayTitle}
          fontWeight={600}
          fontSize={62}
          reveal="letter"
          dashLength={4}
          dashGap={2}
          specks={15}
          intro="none"
          introDuration={2}
          clickKick
          guides={false}
          fontFamily=""
          letterSpacing={-0.05}
          accentColor="#E11D48"
          reach={200}
          softness={0.7}
          lineStyle="dashed"
          strokeWidth={1.5}
          speed={1}
          bounce={0.4}
          selection
          labels
          color="#F5F5F5"
          align="left"
          draggable
          sweep
        />
      </div>

      <p className="mt-1 max-w-2xl text-lg font-medium tracking-[-0.02em] text-[#D4D4D4] sm:text-xl">
        {headline}
      </p>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#A3A3A3]">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
