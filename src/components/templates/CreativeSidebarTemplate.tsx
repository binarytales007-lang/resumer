import { Mail, MapPin, Phone } from 'lucide-react';
import type { ResumeData } from '../../lib/schema';

interface TemplateProps {
  data: ResumeData;
}

export function CreativeSidebarTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills, languages = [] } = data;

  const visibleExperience = experience.filter(
    (item) => item.company.trim() || item.role.trim() || item.bullets.some((b) => b.trim())
  );
  const visibleEducation = education.filter(
    (item) => item.institution.trim() || item.degree.trim() || item.field.trim()
  );
  const visibleSkills = skills.filter((s) => s.trim().length > 0);
  const visibleLanguages = languages.filter((l) => l.name.trim().length > 0);

  const initials = (personalInfo.fullName || 'YN')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="font-sans-resume -m-[14mm] grid min-h-[297mm] grid-cols-[34%_66%] text-[9.5pt] leading-[1.45] text-zinc-800 print:m-0 print:min-h-0">
      {/* Dark Navy Left Sidebar */}
      <aside className="flex flex-col bg-[#112132] text-white">
        {personalInfo.photoUrl?.trim() ? (
          <div className="aspect-square w-full overflow-hidden bg-zinc-800">
            <img
              src={personalInfo.photoUrl}
              alt={personalInfo.fullName || 'Profile'}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#1b324b] text-3xl font-bold tracking-widest text-white/85">
            {initials}
          </div>
        )}

        <div className="p-6">
          <h1 className="text-[18pt] font-bold leading-tight text-white">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          {personalInfo.jobTitle && (
            <p className="mt-1 text-[8.5pt] uppercase tracking-[0.18em] text-zinc-300">
              {personalInfo.jobTitle}
            </p>
          )}
          <div className="mt-3 h-0.5 w-8 bg-white/70" />

          {/* Contact */}
          <div className="mt-6">
            <h2 className="text-[9.5pt] font-bold uppercase tracking-wider text-white">
              Contact
            </h2>
            <div className="mt-1 mb-3 h-0.5 w-6 bg-white/60" />
            <div className="space-y-2.5 text-[8.5pt] text-zinc-300">
              {personalInfo.email && (
                <div className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white" />
                  <span className="break-all">{personalInfo.email}</span>
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white" />
                  <span>{personalInfo.phone}</span>
                </div>
              )}
              {personalInfo.location && (
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white" />
                  <span>{personalInfo.location}</span>
                </div>
              )}
            </div>
          </div>

          {/* Languages */}
          {visibleLanguages.length > 0 && (
            <div className="mt-7">
              <h2 className="text-[9.5pt] font-bold uppercase tracking-wider text-white">
                Languages
              </h2>
              <div className="mt-1 mb-3 h-0.5 w-6 bg-white/60" />
              <div className="space-y-2.5 text-[8.5pt]">
                {visibleLanguages.map((lang) => (
                  <div key={lang.id}>
                    <div className="mb-1 text-zinc-200">{lang.name}</div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                      <div
                        className="h-full bg-white"
                        style={{ width: `${Math.min(100, Math.max(10, lang.level))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* White Right Column */}
      <div className="bg-white p-8">
        {summary.trim() && (
          <section className="mb-6">
            <h2 className="text-[11pt] font-bold uppercase tracking-wider text-[#112132]">
              Profile
            </h2>
            <div className="mt-1 mb-2.5 h-0.5 w-7 bg-[#112132]" />
            <p className="text-[9.2pt] leading-relaxed text-zinc-600">{summary}</p>
          </section>
        )}

        {visibleExperience.length > 0 && (
          <section className="mb-6">
            <h2 className="text-[11pt] font-bold uppercase tracking-wider text-[#112132]">
              Experience
            </h2>
            <div className="mt-1 mb-3 h-0.5 w-7 bg-[#112132]" />
            <div className="space-y-4 border-l border-zinc-200 pl-4">
              {visibleExperience.map((item) => {
                const dateRange = [item.startDate, item.current ? 'Present' : item.endDate]
                  .filter(Boolean)
                  .join(' – ');
                const cleanBullets = item.bullets.filter((b) => b.trim().length > 0);

                return (
                  <div key={item.id} className="print-avoid-break relative">
                    <span className="absolute -left-[20.5px] top-1.5 h-2 w-2 rounded-full bg-[#112132]" />
                    <div className="grid grid-cols-[120px_1fr] gap-3">
                      <div>
                        <div className="text-[9.2pt] font-bold text-zinc-950">
                          {item.role || 'Role'}
                        </div>
                        {dateRange && (
                          <div className="text-[8.2pt] text-zinc-500">{dateRange}</div>
                        )}
                        {item.company && (
                          <div className="text-[8.2pt] font-medium text-zinc-600">
                            {item.company}
                          </div>
                        )}
                      </div>
                      <ul className="space-y-1 text-[8.8pt] text-zinc-600">
                        {cleanBullets.map((b, idx) => (
                          <li key={idx}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {visibleEducation.length > 0 && (
          <section className="mb-6">
            <h2 className="text-[11pt] font-bold uppercase tracking-wider text-[#112132]">
              Education
            </h2>
            <div className="mt-1 mb-3 h-0.5 w-7 bg-[#112132]" />
            <div className="space-y-3 border-l border-zinc-200 pl-4">
              {visibleEducation.map((edu) => {
                const dateRange = [edu.startDate, edu.endDate].filter(Boolean).join(' – ');
                const degreeLine = [edu.degree, edu.field].filter(Boolean).join(' in ');

                return (
                  <div key={edu.id} className="print-avoid-break relative">
                    <span className="absolute -left-[20.5px] top-1.5 h-2 w-2 rounded-full bg-[#112132]" />
                    <div className="text-[9.2pt] font-bold text-zinc-950">
                      {edu.institution || 'Institution'}
                    </div>
                    <div className="text-[8.4pt] text-zinc-600">
                      {[dateRange, degreeLine].filter(Boolean).join('  •  ')}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {visibleSkills.length > 0 && (
          <section className="print-avoid-break">
            <h2 className="text-[11pt] font-bold uppercase tracking-wider text-[#112132]">
              Expertise
            </h2>
            <div className="mt-1 mb-3 h-0.5 w-7 bg-[#112132]" />
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[8.8pt]">
              {visibleSkills.map((skill, idx) => (
                <div key={idx} className="flex items-center justify-between gap-2">
                  <span className="font-medium text-zinc-700">{skill}</span>
                  <div className="h-1.5 w-20 overflow-hidden rounded-full bg-zinc-200">
                    <div className="h-full w-4/5 bg-[#112132]" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
