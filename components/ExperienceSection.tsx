import { SectionHeader } from "@/components/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/Reveal";
import { portfolioData } from "@/data/portfolio";

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="relative border-b border-[#262626]/80 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          index={experience.index}
          eyebrow={experience.eyebrow}
          headline={experience.headline}
        />

        <div className="relative pl-6 sm:pl-10">
          <div
            className="absolute bottom-2 left-1.5 top-2 w-px bg-gradient-to-b from-[#E11D48] via-[#262626] to-[#262626] sm:left-2.5"
            aria-hidden="true"
          />

          <StaggerContainer className="space-y-6">
            {experience.items.map((item) => (
              <StaggerItem key={item.id}>
                <article className="card-surface group relative rounded-xl p-6 sm:p-8">
                  <span
                    className="absolute -left-[25px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#E11D48] bg-[#0A0A0A] sm:-left-[37px]"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48] transition-transform duration-200 group-hover:scale-125" />
                  </span>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-4">
                      <span className="inline-flex rounded border border-[#262626] bg-[#0A0A0A] px-2.5 py-1 font-mono text-xs text-[#F43F5E]">
                        {item.period}
                      </span>
                      <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-[#737373]">
                        {item.type} · {item.location}
                      </p>
                    </div>

                    <div className="lg:col-span-8">
                      <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#F5F5F5] sm:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 font-mono text-sm text-[#E11D48]">
                        {item.organization}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#A3A3A3] sm:text-[15px]">
                        {item.summary}
                      </p>

                      <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#262626] pt-4 sm:grid-cols-2">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D4D4D4] sm:text-[13px]"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E11D48]"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
