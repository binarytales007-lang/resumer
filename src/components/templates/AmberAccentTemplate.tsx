import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { ResumeData } from '../../lib/schema';

interface TemplateProps {
  data: ResumeData;
}

export function AmberAccentTemplate({ data }: TemplateProps) {
  const {
    personalInfo,
    experience,
    education,
    skills,
    references = [],
    interests = [],
  } = data;

  const visibleExperience = experience.filter(
    (item) => item.company.trim() || item.role.trim() || item.bullets.some((b) => b.trim())
  );
  const visibleEducation = education.filter(
    (item) => item.institution.trim() || item.degree.trim() || item.field.trim()
  );
  const visibleSkills = skills.filter((s) => s.trim().length > 0);
  const visibleReferences = references.filter((r) => r.name.trim().length > 0);
  const visibleInterests = interests.filter((i) => i.trim().length > 0);

  const initials = (personalInfo.fullName || 'YN')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="font-sans-resume -m-[14mm] grid min-h-[297mm] grid-cols-[37%_63%] text-[9.3pt] leading-[1.45] text-zinc-800 print:m-0 print:min-h-0">
      {/* Left Light-Gray Sidebar with Yellow Accents */}
      <aside className="bg-zinc-100 p-7">
        <div className="mx-auto mb-6 w-36 overflow-hidden rounded-b-3xl bg-[#facc15] pt-3 shadow-sm">
          {personalInfo.photoUrl?.trim() ? (
            <img
              src={personalInfo.photoUrl}
              alt={personalInfo.fullName || 'Profile'}
              className="aspect-square w-full object-cover"
            />
          ) : (
            <div className="flex aspect-square w-full items-center justify-center text-3xl font-bold text-zinc-900">
              {initials}
            </div>
          )}
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-[10pt] font-bold uppercase tracking-wider text-zinc-950">
            Contact
          </h2>
          <div className="mt-2.5 space-y-2.5 text-[8.4pt] text-zinc-700">
            {personalInfo.location && (
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#facc15] text-zinc-950">
                  <MapPin className="h-3 w-3" />
                </span>
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#facc15] text-zinc-950">
                  <Phone className="h-3 w-3" />
                </span>
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.email && (
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#facc15] text-zinc-950">
                  <Mail className="h-3 w-3" />
                </span>
                <span className="break-all">{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#facc15] text-zinc-950">
                  <Globe className="h-3 w-3" />
                </span>
                <span className="break-all">{personalInfo.website}</span>
              </div>
            )}
          </div>
        </div>

        {/* Education */}
        {visibleEducation.length > 0 && (
          <div className="mt-7">
            <h2 className="text-[10pt] font-bold uppercase tracking-wider text-zinc-950">
              Education
            </h2>
            <div className="mt-2.5 space-y-3 text-[8.5pt]">
              {visibleEducation.map((edu) => {
                const dateRange = [edu.startDate, edu.endDate].filter(Boolean).join('–');
                const degreeLine = [edu.degree, edu.field].filter(Boolean).join(' in ');
                return (
                  <div key={edu.id}>
                    <div className="font-bold text-zinc-950">{degreeLine || 'Degree'}</div>
                    {edu.institution && <div className="text-zinc-600">{edu.institution}</div>}
                    {dateRange && <div className="text-zinc-500">{dateRange}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* References */}
        {visibleReferences.length > 0 && (
          <div className="mt-7">
            <h2 className="text-[10pt] font-bold uppercase tracking-wider text-zinc-950">
              Reference
            </h2>
            <div className="mt-2.5 space-y-2.5 text-[8.5pt]">
              {visibleReferences.map((ref) => (
                <div key={ref.id} className="border-l-2 border-[#facc15] pl-2.5">
                  <div className="font-bold text-zinc-950">{ref.name}</div>
                  {ref.role && <div className="text-zinc-600">{ref.role}</div>}
                  {ref.company && <div className="text-zinc-500">{ref.company}</div>}
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Right White Column */}
      <div className="bg-white p-8">
        <header className="border-b-2 border-[#facc15] pb-4">
          <h1 className="text-[22pt] font-bold uppercase leading-tight tracking-tight text-zinc-950">
            {personalInfo.fullName || 'YOUR NAME'}
          </h1>
          {personalInfo.jobTitle && (
            <p className="mt-1 text-[10pt] uppercase tracking-[0.2em] text-zinc-600">
              {personalInfo.jobTitle}
            </p>
          )}
        </header>

        {visibleExperience.length > 0 && (
          <section className="mt-6">
            <h2 className="text-[10.5pt] font-bold uppercase tracking-wider text-zinc-950">
              Job Experience
            </h2>
            <div className="mt-3 space-y-4">
              {visibleExperience.map((item) => {
                const dateRange = [item.startDate, item.current ? 'Present' : item.endDate]
                  .filter(Boolean)
                  .join(' – ');
                const cleanBullets = item.bullets.filter((b) => b.trim().length > 0);

                return (
                  <div
                    key={item.id}
                    className="print-avoid-break border-l-2 border-[#facc15] pl-3.5"
                  >
                    {dateRange && (
                      <div className="text-[8.2pt] font-semibold text-zinc-500">{dateRange}</div>
                    )}
                    <div className="font-bold text-zinc-950">
                      {item.role || 'Role'}
                      {item.company ? ` — ${item.company}` : ''}
                    </div>
                    {cleanBullets.length > 0 && (
                      <ul className="mt-1 space-y-0.5 text-[8.8pt] text-zinc-700">
                        {cleanBullets.map((b, idx) => (
                          <li key={idx}>{b}</li>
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
          <section className="mt-6 print-avoid-break">
            <h2 className="text-[10.5pt] font-bold uppercase tracking-wider text-zinc-950">
              Skills_
            </h2>
            <div className="mt-2.5 grid grid-cols-2 gap-x-6 gap-y-2 text-[8.8pt]">
              {visibleSkills.map((skill, idx) => (
                <div key={idx} className="flex items-center justify-between gap-2">
                  <span className="font-medium text-zinc-800">{skill}</span>
                  <div className="flex gap-1">
                    {[0, 1, 2, 3, 4].map((dot) => (
                      <span
                        key={dot}
                        className={`h-2 w-2 rounded-full ${
                          dot < 4 ? 'bg-[#facc15]' : 'bg-zinc-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {visibleInterests.length > 0 && (
          <section className="mt-6 print-avoid-break">
            <h2 className="text-[10.5pt] font-bold uppercase tracking-wider text-zinc-950">
              Interests
            </h2>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-[8.8pt] text-zinc-700">
              {visibleInterests.map((interest, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#facc15]" />
                  <span>{interest}</span>
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
