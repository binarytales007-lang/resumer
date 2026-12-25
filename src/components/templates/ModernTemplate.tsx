import type { ResumeData } from '../../lib/schema';

interface TemplateProps {
  data: ResumeData;
}

export function ModernTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, projects, education, skills } = data;
  const contactItems = [
    personalInfo.location,
    personalInfo.email,
    personalInfo.website,
    personalInfo.linkedin,
    personalInfo.phone,
  ].filter((item) => item && item.trim().length > 0);

  const visibleExperience = experience.filter(
    (item) => item.company.trim() || item.role.trim() || item.bullets.some((b) => b.trim())
  );
  const visibleProjects = projects.filter(
    (item) => item.name.trim() || item.role.trim() || item.bullets.some((b) => b.trim())
  );
  const visibleEducation = education.filter(
    (item) => item.institution.trim() || item.degree.trim() || item.field.trim()
  );
  const visibleSkills = skills.filter((s) => s.trim().length > 0);

  return (
    <div className="font-sans-resume text-[9.8pt] leading-[1.45] text-zinc-800">
      <header className="border-b-2 border-[#107c57] pb-3">
        <h1 className="text-[22pt] font-bold uppercase tracking-tight text-zinc-950">
          {personalInfo.fullName || 'YOUR NAME'}
        </h1>
        {personalInfo.jobTitle && (
          <p className="mt-0.5 text-[10.8pt] font-medium text-zinc-600">
            {personalInfo.jobTitle}
          </p>
        )}
        {contactItems.length > 0 && (
          <p className="mt-1.5 text-[8.8pt] text-zinc-500">
            {contactItems.join('  •  ')}
          </p>
        )}
      </header>

      {summary.trim() && (
        <section className="mt-4">
          <h2 className="text-[9.8pt] font-bold uppercase tracking-wider text-zinc-950">
            Summary
          </h2>
          <div className="mt-1 mb-2 h-0.5 w-6 bg-[#107c57]" />
          <p className="text-[9.5pt] leading-relaxed text-zinc-700">{summary}</p>
        </section>
      )}

      {visibleExperience.length > 0 && (
        <section className="mt-4">
          <h2 className="text-[9.8pt] font-bold uppercase tracking-wider text-zinc-950">
            Experience
          </h2>
          <div className="mt-1 mb-2.5 h-0.5 w-6 bg-[#107c57]" />
          <div className="space-y-3">
            {visibleExperience.map((item) => {
              const dateRange = [item.startDate, item.current ? 'Present' : item.endDate]
                .filter(Boolean)
                .join('–');
              const cleanBullets = item.bullets.filter((b) => b.trim().length > 0);

              return (
                <div key={item.id} className="print-avoid-break">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="font-bold text-zinc-950">
                      {item.role || 'Role'}
                      {item.company ? ` — ${item.company}` : ''}
                    </div>
                    {dateRange && (
                      <div className="shrink-0 text-[8.8pt] font-medium text-zinc-600">
                        {dateRange}
                      </div>
                    )}
                  </div>
                  {cleanBullets.length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[9.3pt] text-zinc-700">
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

      {visibleProjects.length > 0 && (
        <section className="mt-4">
          <h2 className="text-[9.8pt] font-bold uppercase tracking-wider text-zinc-950">
            Projects
          </h2>
          <div className="mt-1 mb-2.5 h-0.5 w-6 bg-[#107c57]" />
          <div className="space-y-2.5">
            {visibleProjects.map((proj) => {
              const dateRange = [proj.startDate, proj.endDate].filter(Boolean).join('–');
              const cleanBullets = proj.bullets.filter((b) => b.trim().length > 0);

              return (
                <div key={proj.id} className="print-avoid-break">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="font-bold text-zinc-950">
                      {proj.name || 'Project'}
                      {proj.role ? ` — ${proj.role}` : ''}
                    </div>
                    {dateRange && (
                      <div className="shrink-0 text-[8.8pt] text-zinc-600">{dateRange}</div>
                    )}
                  </div>
                  {cleanBullets.length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[9.3pt] text-zinc-700">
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
          <h2 className="text-[9.8pt] font-bold uppercase tracking-wider text-zinc-950">
            Education
          </h2>
          <div className="mt-1 mb-2 h-0.5 w-6 bg-[#107c57]" />
          <div className="space-y-2">
            {visibleEducation.map((edu) => {
              const dateRange = [edu.startDate, edu.endDate].filter(Boolean).join('–');
              const degreeLine = [edu.degree, edu.field].filter(Boolean).join(' in ');

              return (
                <div
                  key={edu.id}
                  className="print-avoid-break flex items-baseline justify-between gap-4"
                >
                  <div>
                    <div className="font-bold text-zinc-950">
                      {degreeLine || 'Degree'}
                      {edu.institution ? ` — ${edu.institution}` : ''}
                    </div>
                    {edu.gpa && <div className="text-[9pt] text-zinc-600">GPA: {edu.gpa}</div>}
                  </div>
                  {dateRange && (
                    <div className="shrink-0 text-[8.8pt] font-medium text-zinc-600">
                      {dateRange}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {visibleSkills.length > 0 && (
        <section className="mt-4 print-avoid-break">
          <h2 className="text-[9.8pt] font-bold uppercase tracking-wider text-zinc-950">
            Skills
          </h2>
          <div className="mt-1 mb-2 h-0.5 w-6 bg-[#107c57]" />
          <p className="text-[9.4pt] text-zinc-700">{visibleSkills.join('  •  ')}</p>
        </section>
      )}
    </div>
  );
}
