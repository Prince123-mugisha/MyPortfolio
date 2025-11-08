interface Tool {
  name: string;
  description: string;
  icon: string;
  bgColor: string;
}

const tools: Tool[] = [
  {
    name: "Figma",
    description: "For designing",
    icon: "🎨",
    bgColor: "bg-purple-50",
  },
  {
    name: "Notion",
    description: "Notes & Plans",
    icon: "📝",
    bgColor: "bg-gray-50",
  },
  {
    name: "Git",
    description: "Version Control",
    icon: "🔀",
    bgColor: "bg-orange-50",
  },
  {
    name: "ExpressJS",
    description: "Web Framework",
    icon: "⚡",
    bgColor: "bg-gray-50",
  },
  {
    name: "MongoDB",
    description: "Database",
    icon: "🍃",
    bgColor: "bg-green-50",
  },
  {
    name: "NodeJS",
    description: "Runtime Environment",
    icon: "📦",
    bgColor: "bg-green-50",
  },
  {
    name: "React",
    description: "JS Library",
    icon: "⚛️",
    bgColor: "bg-blue-50",
  },
  {
    name: "Tailwind",
    description: "Styling the UI",
    icon: "🎨",
    bgColor: "bg-cyan-50",
  },
  {
    name: "Spring Boot",
    description: "Java Framework",
    icon: "🍃",
    bgColor: "bg-green-50",
  },
  {
    name: "Java",
    description: "Programming Language",
    icon: "☕",
    bgColor: "bg-red-50",
  },
  {
    name: "PostgreSQL",
    description: "Database",
    icon: "🐘",
    bgColor: "bg-blue-50",
  },
  {
    name: "MySQL",
    description: "Database",
    icon: "🐬",
    bgColor: "bg-blue-50",
  },
  {
    name: "DevOps",
    description: "CI/CD & Deployment",
    icon: "🚀",
    bgColor: "bg-indigo-50",
  },
];

export const Workbox = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">Workbox</h2>
        <p className="text-foreground/60 mb-12">Tools and technologies I work with</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="bg-white rounded-2xl p-5 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] border border-gray-100"
            >
              <div className="flex items-start gap-4">
                <div className={`rounded-xl ${tool.bgColor} p-3 text-2xl flex items-center justify-center w-14 h-14 flex-shrink-0`}>
                  {tool.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-base mb-1 text-gray-900">{tool.name}</h3>
                  <p className="text-sm text-gray-600">{tool.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};