import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Github, Linkedin, Globe } from "lucide-react";

export const Hero = () => {
  return (
    <section className="pt-32 pb-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Tabs Navigation */}
        <Tabs defaultValue="everyone" className="mb-8">
          <TabsList className="flex gap-6 bg-transparent p-0 border-b border-muted">
            <TabsTrigger
              value="everyone"
              className="relative pb-2 text-sm md:text-base font-medium text-foreground data-[state=active]:font-semibold data-[state=active]:after:content-[''] data-[state=active]:after:absolute data-[state=active]:after:left-0 data-[state=active]:after:bottom-0 data-[state=active]:after:h-[2px] data-[state=active]:after:w-full data-[state=active]:after:bg-foreground"
            >
              For Everyone
            </TabsTrigger>
            <TabsTrigger
              value="recruiters"
              className="relative pb-2 text-sm md:text-base font-medium text-muted-foreground data-[state=active]:text-foreground data-[state=active]:font-semibold data-[state=active]:after:content-[''] data-[state=active]:after:absolute data-[state=active]:after:left-0 data-[state=active]:after:bottom-0 data-[state=active]:after:h-[2px] data-[state=active]:after:w-full data-[state=active]:after:bg-foreground"
            >
              Recruiters
            </TabsTrigger>
            <TabsTrigger
              value="designers"
              className="relative pb-2 text-sm md:text-base font-medium text-muted-foreground data-[state=active]:text-foreground data-[state=active]:font-semibold data-[state=active]:after:content-[''] data-[state=active]:after:absolute data-[state=active]:after:left-0 data-[state=active]:after:bottom-0 data-[state=active]:after:h-[2px] data-[state=active]:after:w-full data-[state=active]:after:bg-foreground"
            >
              Designers
            </TabsTrigger>
            <TabsTrigger
              value="startups"
              className="relative pb-2 text-sm md:text-base font-medium text-muted-foreground data-[state=active]:text-foreground data-[state=active]:font-semibold data-[state=active]:after:content-[''] data-[state=active]:after:absolute data-[state=active]:after:left-0 data-[state=active]:after:bottom-0 data-[state=active]:after:h-[2px] data-[state=active]:after:w-full data-[state=active]:after:bg-foreground"
            >
              Start ups
            </TabsTrigger>
          </TabsList>

          {/* Tab Content */}
          <TabsContent value="everyone">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-snug mt-8 text-foreground">
              Hi, I'm Prince Mbonyumugisha. I do full stack web development and
              specialize in frontend and backend development.
            </h1>
          </TabsContent>

          <TabsContent value="recruiters">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-snug mt-8 text-foreground">
              I’m a Full-Stack Developer with 3+ years of experience building and deploying
              scalable web applications. Skilled in React, Node.js, and Spring Boot.
            </h1>
          </TabsContent>

          <TabsContent value="designers">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-snug mt-8 text-foreground">
              I collaborate with designers to turn creative ideas into functional,
              beautiful, and responsive user experiences.
            </h1>
          </TabsContent>

          <TabsContent value="startups">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-snug mt-8 text-foreground">
              From idea to launch, I help startups build high-quality web apps quickly and efficiently.
            </h1>
          </TabsContent>
        </Tabs>

        {/* Social Links */}
        <div className="flex items-center gap-6 mt-8">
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
