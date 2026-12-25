import type { ResumeData } from '../../lib/schema';

interface TemplateProps {
  data: ResumeData;
}

export function ExecutiveTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills } = data;
  const contactItems = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.website,
    personalInfo.linkedin,
  ].filter((item) => item && item.trim().length > 0);

  const visibleExperience = experience.filter(
    (item) => item.company.trim() || item.role.trim() || item.bullets.some((b) => b.trim())
  );
  const visibleEducation = education.filter(
    (item) => item.institution.trim() || item.degree.trim() || item.field.trim()
  );
  const visibleSkills = skills.filter((s) => s.trim().length > 0);

  return (
    <div className="font-sans-resume text-[9.8pt] leading-[1.45] text-zinc-800">
      {/* Full-bleed Forest Green Header */}
      <header className="-mx-[14mm] -mt-[14mm] mb-6 flex items-center justify-between gap-6 bg-[#1d3c28] px-[14mm] py-7 text-white print:mx-0 print:mt-0 print:rounded-none">
        <div>
          <h1 className="text-[23pt] font-bold uppercase tracking-wide text-white">
            {personalInfo.fullName || 'YOUR NAME'}
          </h1>
          {personalInfo.jobTitle && (
            <p className="mt-0.5 text-[11pt] font-normal text-emerald-100/90">
              {personalInfo.jobTitle}
            </p>
          )}
        </div>
        {contactItems.length > 0 && (
          <ul className="space-y-0.5 text-right text-[8.8pt] text-emerald-50/90">
            {contactItems.map((item, idx) => (
              <li key={idx}>• {item}</li>
            ))}
          </ul>
        )}
      </header>

      {summary.trim() && (
        <section className="mb-5">
          <h2 className="text-[10.5pt] font-bold uppercase tracking-wider text-[#1d3c28]">
            Summary
          </h2>
          <p className="mt-1.5 text-[9.6pt] leading-relaxed text-zinc-700">{summary}</p>
        </section>
      )}

      {visibleExperience.length > 0 && (
        <section className="mb-5">
          <h2 className="text-[10.5pt] font-bold uppercase tracking-wider text-[#1d3c28]">
            Experience
          </h2>
          <div className="mt-2.5 space-y-3.5">
            {visibleExperience.map((item) => {
              const dateRange = [item.startDate, item.current ? 'Present' : item.endDate]
                .filter(Boolean)
                .join(' – ');
              const cleanBullets = item.bullets.filter((b) => b.trim().length > 0);

              return (
                <div key={item.id} className="print-avoid-break">
                  <div className="text-[10pt]">
                    <span className="font-bold text-zinc-950">{item.role || 'Role'}</span>
                    {item.company && <span className="text-zinc-700"> — {item.company}</span>}
                    {dateRange && <span className="text-zinc-500"> | {dateRange}</span>}
                  </div>
                  {cleanBullets.length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[9.4pt] text-zinc-700">
                      {cleanBullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {visibleSkills.length > 0 && (
        <section className="mb-5 print-avoid-break">
          <h2 className="text-[10.5pt] font-bold uppercase tracking-wider text-[#1d3c28]">
            Skills
          </h2>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {visibleSkills.map((skill, idx) => (
              <span
                key={idx}
                className="rounded-md bg-[#e9f0eb] px-2.5 py-1 text-[8.8pt] font-medium text-[#1d3c28]"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {visibleEducation.length > 0 && (
        <section className="print-avoid-break">
          <h2 className="text-[10.5pt] font-bold uppercase tracking-wider text-[#1d3c28]">
            Education
          </h2>
          <div className="mt-2 space-y-2">
            {visibleEducation.map((edu) => {
              const dateRange = [edu.startDate, edu.endDate].filter(Boolean).join(' – ');
              const degreeLine = [edu.degree, edu.field].filter(Boolean).join(' in ');

              return (
                <div key={edu.id}>
                  <div className="text-[9.8pt]">
                    <span className="font-bold text-zinc-950">
                      {degreeLine || 'Degree'}
                    </span>
                    {edu.institution && (
                      <span className="text-zinc-700"> — {edu.institution}</span>
                    )}
                    {dateRange && <span className="text-zinc-500"> | {dateRange}</span>}
                  </div>
                  {edu.gpa && (
                    <p className="mt-0.5 text-[9pt] text-zinc-600">GPA / Honors: {edu.gpa}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
