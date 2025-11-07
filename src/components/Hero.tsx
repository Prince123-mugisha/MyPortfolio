import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Github, Linkedin, Globe } from "lucide-react";

export const Hero = () => {
  return (
    <section className="pt-32 pb-16 px-6">
      <div className="max-w-5xl mx-auto">
        <Tabs defaultValue="startups" className="mb-8">
          <TabsList className="bg-muted/50 p-1">
            <TabsTrigger value="everyone" className="rounded-lg">For Everyone</TabsTrigger>
            <TabsTrigger value="recruiters" className="rounded-lg">Recruiters</TabsTrigger>
            <TabsTrigger value="designers" className="rounded-lg">Designers</TabsTrigger>
            <TabsTrigger value="startups" className="rounded-lg">Start ups</TabsTrigger>
          </TabsList>
        </Tabs>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
          From ideation to launch, I help startups create high quality Web App as quickly as possible
        </h1>

        <div className="flex items-center gap-4">
          <a 
            href="#" 
            className="text-foreground/60 hover:text-foreground transition-colors"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
          <a 
            href="#" 
            className="text-foreground/60 hover:text-foreground transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a 
            href="#" 
            className="text-foreground/60 hover:text-foreground transition-colors"
            aria-label="Website"
          >
            <Globe className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
};
