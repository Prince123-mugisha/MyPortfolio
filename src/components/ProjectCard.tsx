import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  title: string;
  description: string;
  colorClass: string;
  link?: string;
  size?: "small" | "large";
  preview?: React.ReactNode;
}

export const ProjectCard = ({ 
  title, 
  description, 
  colorClass, 
  link = "#",
  size = "small",
  preview 
}: ProjectCardProps) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative rounded-3xl p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg",
        "flex flex-col justify-between",
        size === "large" ? "min-h-[280px]" : "min-h-[220px]",
        colorClass
      )}
    >
      {/* Icon */}
      <div className="absolute top-4 right-4">
        <div className="rounded-full bg-background/80 p-1.5 transition-transform group-hover:scale-110">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>

      {/* Content */}
      <div>
        <h3 className="text-lg font-semibold mb-2 leading-tight">{title}</h3>
        <p className="text-sm leading-relaxed opacity-80">{description}</p>
        {preview}
      </div>
    </a>
  );
};
