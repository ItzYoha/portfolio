import { Code2, Cpu, Wrench } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/Reveal";
import { portfolioData } from "@/data/portfolio";

const CATEGORY_ICONS = {
  languages: Code2,
  "web-ai": Cpu,
  "tools-creative": Wrench,
} as const;

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="relative border-b border-[#262626]/80 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          index={skills.index}
          eyebrow={skills.eyebrow}
          headline={skills.headline}
        />

        <StaggerContainer className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {skills.groups.map((group) => {
            const Icon =
              CATEGORY_ICONS[group.id as keyof typeof CATEGORY_ICONS] ?? Code2;

            return (
              <StaggerItem key={group.id} className="h-full">
                <article className="card-surface group relative flex h-full flex-col justify-between overflow-hidden rounded-xl p-7">
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#E11D48] via-[#DC2626] to-transparent transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tracking-[0.16em] text-[#737373]">
                        CAT // {group.index}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#262626] bg-[#0A0A0A] text-[#A3A3A3] transition-colors duration-200 group-hover:border-[#E11D48]/50 group-hover:text-[#E11D48]">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-[#F5F5F5]">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
                      {group.description}
                    </p>
                  </div>

                  <ul
                    aria-label={`${group.title} skills`}
                    className="mt-7 flex flex-wrap gap-2 border-t border-[#262626] pt-6"
                  >
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-[#262626] bg-[#0A0A0A] px-2.5 py-1 font-mono text-xs text-[#E5E5E5] transition-colors duration-200 hover:border-[#E11D48]/60 hover:text-[#F5F5F5]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
