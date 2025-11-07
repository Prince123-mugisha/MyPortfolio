import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  title: string;
  description: string;
  colorClass: string;
  link?: string;
  size?: "small" | "large";
}

export const ProjectCard = ({ 
  title, 
  description, 
  colorClass, 
  link = "#",
  size = "small" 
}: ProjectCardProps) => {
  return (
    <a
      href={link}
      className={cn(
        "group relative rounded-3xl p-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg",
        "flex flex-col justify-between",
        size === "large" ? "min-h-[300px]" : "min-h-[250px]",
        colorClass
      )}
    >
      <div className="absolute top-6 right-6">
        <div className="rounded-full bg-background/90 p-2 transition-transform group-hover:scale-110">
          <ArrowUpRight className="h-5 w-5" />
        </div>
      </div>

      <div>
        <h3 className="text-3xl font-bold mb-3">{title}</h3>
        <p className="text-base leading-relaxed opacity-90">{description}</p>
      </div>
    </a>
  );
};
