interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  type: string;
  current?: boolean;
}

const experiences: ExperienceItem[] = [
  {
    company: "Gerayo™",
    role: "Co-founder",
    period: "Jun 2024 - Aug 2025",
    type: "Part-Time",
  },
  {
    company: "Outside Hospitality",
    role: "Frontend designer/developer",
    period: "Aug 2024 - Sep 2025",
    type: "Full-Time",
  },
  {
    company: "Outside Hospitality",
    role: "Frontend engineer",
    period: "Sep 2025 - Present",
    type: "Full-Time",
    current: true,
  },
];

export const Experience = () => {
  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">Experience</h2>

        <div className="relative">
          <div className="absolute left-[9px] top-3 bottom-3 w-[2px] bg-border" />
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-10">
                <div className="absolute left-0 top-2 h-5 w-5 rounded-full bg-muted border-2 border-background" />
                
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">{exp.company}</h3>
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{exp.role}</p>
                      {exp.current && (
                        <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                          Current Position
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-foreground/60">
                      {exp.period} • {exp.type}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm font-medium text-foreground/60">Currently Employed</p>
        </div>
      </div>
    </section>
  );
};
