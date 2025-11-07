import { Code, Database, FileText, GitBranch, Layout, Server } from "lucide-react";

interface Tool {
  name: string;
  description: string;
  icon: React.ReactNode;
}

const tools: Tool[] = [
  {
    name: "Figma",
    description: "For designing",
    icon: <Layout className="h-6 w-6" />,
  },
  {
    name: "Notion",
    description: "Notes & Plans",
    icon: <FileText className="h-6 w-6" />,
  },
  {
    name: "Git",
    description: "Version Control",
    icon: <GitBranch className="h-6 w-6" />,
  },
  {
    name: "ExpressJS",
    description: "Web Framework",
    icon: <Code className="h-6 w-6" />,
  },
  {
    name: "MongoDB",
    description: "Database",
    icon: <Database className="h-6 w-6" />,
  },
  {
    name: "NodeJS",
    description: "Runtime Environment",
    icon: <Server className="h-6 w-6" />,
  },
  {
    name: "React",
    description: "JS Library",
    icon: <Code className="h-6 w-6" />,
  },
  {
    name: "Tailwind",
    description: "Styling the UI",
    icon: <Layout className="h-6 w-6" />,
  },
];

export const Workbox = () => {
  return (
    <section className="py-16 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">Workbox</h2>
        <p className="text-foreground/60 mb-12">Tools and technologies I work with</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="bg-background rounded-2xl p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-muted p-3">
                  {tool.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{tool.name}</h3>
                  <p className="text-sm text-foreground/60">{tool.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
