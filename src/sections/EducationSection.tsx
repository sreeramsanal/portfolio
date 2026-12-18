import { EDUCATION } from "@/data/projects";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-[#f2ede4]/[0.08] bg-deep py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <h2
              id="education-heading"
              className="font-display-editorial text-[clamp(1.75rem,2.8vw,2.4rem)] font-semibold tracking-[-0.025em] text-ink"
            >
              Education
            </h2>
          </div>

          <div className="divide-y divide-[#f2ede4]/10 border-y border-[#f2ede4]/10 lg:col-span-8">
            {EDUCATION.map((item) => (
              <div
                key={item.degree}
                className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <h3 className="font-display-editorial text-[20px] font-medium text-ink">
                    {item.degree} — {item.field}
                  </h3>
                  <p className="mt-1 text-[15px] text-ink-secondary">
                    {item.institution}, {item.location}
                  </p>
                </div>
                <div className="font-mono flex items-center gap-4 text-[13px] text-ink-muted tabular-nums sm:shrink-0">
                  <span>{item.period}</span>
                  <span className="font-medium text-ink">CGPA {item.cgpa}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
