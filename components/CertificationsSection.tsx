import { Award, Download, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/Reveal";
import { portfolioData } from "@/data/portfolio";

export function CertificationsSection() {
  const { certifications } = portfolioData;

  return (
    <section
      id="certifications"
      className="relative border-b border-[#262626]/80 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          index={certifications.index}
          eyebrow={certifications.eyebrow}
          headline={certifications.headline}
        />

        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.items.map((cert) => (
            <StaggerItem key={cert.id} className="h-full">
              <article className="card-surface group relative flex h-full flex-col justify-between overflow-hidden rounded-xl p-6">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#E11D48] transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#0A0A0A] px-2.5 py-1 font-mono text-[11px] font-medium text-[#E5E5E5]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#E11D48]" />
                      {cert.issuer}
                    </span>
                    <span className="font-mono text-[11px] text-[#737373]">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-[#F5F5F5]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
                    {cert.focus}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#262626] pt-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#737373]">
                    <Award className="h-3.5 w-3.5 text-[#E11D48]" />
                    CREDENTIAL
                  </span>

                  {cert.certificateUrl ? (
                    <a
                      href={cert.certificateUrl}
                      download
                      aria-label={`Download ${cert.title} certificate`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#262626] bg-[#0A0A0A] px-3 py-1.5 font-mono text-[11px] font-medium text-[#E5E5E5] transition-colors duration-200 hover:border-[#E11D48]/60 hover:bg-[#E11D48]/10 hover:text-[#F5F5F5]"
                    >
                      <Download className="h-3.5 w-3.5 text-[#E11D48]" />
                      <span>Download</span>
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-[#A3A3A3]">
                      {cert.issuer.toUpperCase()}
                    </span>
                  )}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
