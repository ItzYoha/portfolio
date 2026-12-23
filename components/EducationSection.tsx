import { GraduationCap, MapPin } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/Reveal";
import { portfolioData } from "@/data/portfolio";

export function EducationSection() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      className="relative border-b border-[#262626]/80 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          index={education.index}
          eyebrow={education.eyebrow}
          headline={education.headline}
        />

        <StaggerContainer className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {education.items.map((edu) => (
            <StaggerItem
              key={edu.id}
              className={edu.isPrimary ? "lg:col-span-7" : "lg:col-span-5"}
            >
              <article className="card-surface group relative flex h-full flex-col justify-between overflow-hidden rounded-xl p-7 sm:p-8">
                {edu.isPrimary && (
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#E11D48] via-[#9F1239] to-transparent"
                    aria-hidden="true"
                  />
                )}

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#262626] bg-[#0A0A0A] text-[#E11D48]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <span className="rounded border border-[#262626] bg-[#0A0A0A] px-3 py-1 font-mono text-xs text-[#F43F5E]">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em] text-[#F5F5F5] sm:text-2xl">
                    {edu.institution}
                  </h3>
                  <p className="mt-2 text-base font-medium text-[#E5E5E5]">
                    {edu.degree}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
                    {edu.focus}
                  </p>
                </div>

                <div className="mt-7 flex items-center gap-2 border-t border-[#262626] pt-4 font-mono text-xs text-[#737373]">
                  <MapPin className="h-3.5 w-3.5 text-[#E11D48]" />
                  <span>{edu.location}</span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
