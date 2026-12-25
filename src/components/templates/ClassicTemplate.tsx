import type { ResumeData } from '../../lib/schema';

interface TemplateProps {
  data: ResumeData;
}

export function ClassicTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills } = data;
  const contactItems = [
    personalInfo.location,
    personalInfo.phone,
    personalInfo.email,
    personalInfo.linkedin,
    personalInfo.website,
  ].filter((item) => item && item.trim().length > 0);

  const visibleExperience = experience.filter(
    (item) => item.company.trim() || item.role.trim() || item.bullets.some((b) => b.trim())
  );
  const visibleEducation = education.filter(
    (item) => item.institution.trim() || item.degree.trim() || item.field.trim()
  );
  const visibleSkills = skills.filter((s) => s.trim().length > 0);

  return (
    <div className="font-serif-resume text-[10.2pt] leading-[1.45] text-zinc-900">
      <header className="pb-3 text-center">
        <h1 className="text-[22pt] font-bold uppercase tracking-[0.06em] text-zinc-950">
          {personalInfo.fullName || 'YOUR NAME'}
        </h1>
        {contactItems.length > 0 && (
          <p className="mt-1 text-[9.5pt] text-zinc-700">
            {contactItems.join('  |  ')}
          </p>
        )}
      </header>

      {summary.trim() && (
        <section className="mt-3">
          <h2 className="border-b border-zinc-800 pb-0.5 text-[10pt] font-bold uppercase tracking-[0.08em] text-zinc-950">
            Executive Summary
          </h2>
          <p className="mt-2 text-[9.8pt] leading-relaxed text-zinc-800">{summary}</p>
        </section>
      )}

      {visibleExperience.length > 0 && (
        <section className="mt-4">
          <h2 className="border-b border-zinc-800 pb-0.5 text-[10pt] font-bold uppercase tracking-[0.08em] text-zinc-950">
            Experience
          </h2>
          <div className="mt-2.5 space-y-3.5">
            {visibleExperience.map((item) => {
              const dateRange = [item.startDate, item.current ? 'Present' : item.endDate]
                .filter(Boolean)
                .join(' — ');
              const cleanBullets = item.bullets.filter((b) => b.trim().length > 0);

              return (
                <div key={item.id} className="print-avoid-break">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="font-bold text-zinc-950">
                      {item.role || 'Role'}
                      {item.company ? ` — ${item.company}` : ''}
                    </div>
                    {dateRange && (
                      <div className="shrink-0 text-[9.5pt] text-zinc-800">{dateRange}</div>
                    )}
                  </div>
                  {item.location && (
                    <div className="text-[9.3pt] italic text-zinc-700">{item.location}</div>
                  )}
                  {cleanBullets.length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[9.6pt] text-zinc-800">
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

      {visibleEducation.length > 0 && (
        <section className="mt-4">
          <h2 className="border-b border-zinc-800 pb-0.5 text-[10pt] font-bold uppercase tracking-[0.08em] text-zinc-950">
            Education
          </h2>
          <div className="mt-2 space-y-1.5">
            {visibleEducation.map((edu) => {
              const degreeLine = [edu.degree, edu.field].filter(Boolean).join(' in ');
              const rightMeta = [edu.gpa, edu.endDate || edu.startDate]
                .filter(Boolean)
                .join(', ');

              return (
                <div
                  key={edu.id}
                  className="print-avoid-break flex items-baseline justify-between gap-4 text-[9.8pt]"
                >
                  <div>
                    <span className="font-bold text-zinc-950">
                      {degreeLine || 'Degree'}
                    </span>
                    {edu.institution ? (
                      <span className="text-zinc-800"> — {edu.institution}</span>
                    ) : null}
                  </div>
                  {rightMeta && (
                    <div className="shrink-0 text-[9.5pt] text-zinc-700">{rightMeta}</div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {visibleSkills.length > 0 && (
        <section className="mt-4 print-avoid-break">
          <h2 className="border-b border-zinc-800 pb-0.5 text-[10pt] font-bold uppercase tracking-[0.08em] text-zinc-950">
            Skills &amp; Leadership
          </h2>
          <p className="mt-2 text-[9.6pt] leading-relaxed text-zinc-800">
            <span className="font-bold text-zinc-950">Core Competencies: </span>
            {visibleSkills.join('  •  ')}
          </p>
        </section>
      )}
    </div>
  );
}
