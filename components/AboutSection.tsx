import { Reveal, StaggerContainer, StaggerItem } from "@/components/Reveal";
import TechText from "@/components/TechText";
import { portfolioData } from "@/data/portfolio";

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      className="relative border-b border-[#262626]/80 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mb-10">
          <div className="mb-2 flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-[#A3A3A3] uppercase">
            <span className="font-medium text-[#E11D48]">{about.index}</span>
            <span className="h-px w-8 bg-[#262626]" aria-hidden="true" />
            <span>SECTION</span>
          </div>

          <h2 className="sr-only">About Me — {about.headline}</h2>
          <div className="relative -ml-[5%] h-[78px] w-[105%] max-w-xl sm:h-[94px] lg:h-[104px]">
            <TechText
              text="About Me"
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
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h3 className="text-2xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-3xl lg:text-[2.15rem] lg:leading-[1.18]">
              {about.headline}
            </h3>
            <div className="mt-8 inline-flex items-center gap-2.5 border-l-2 border-[#E11D48] pl-4 font-mono text-xs text-[#A3A3A3]">
              <span>{about.focusNote}</span>
            </div>
          </Reveal>

          <div className="flex flex-col justify-between lg:col-span-7">
            <Reveal
              delay={0.08}
              className="space-y-5 text-base leading-relaxed text-[#A3A3A3] sm:text-lg"
            >
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </Reveal>

            <StaggerContainer className="mt-10 flex flex-wrap gap-3">
              {about.stats.map((stat) => (
                <StaggerItem key={stat}>
                  <div className="card-surface inline-flex items-center gap-2.5 rounded-lg px-4 py-2.5 font-mono text-xs font-medium text-[#F5F5F5] sm:text-[13px]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#E11D48]"
                      aria-hidden="true"
                    />
                    <span>{stat}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
