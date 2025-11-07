import { ProjectCard } from "./ProjectCard";

export const Projects = () => {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-semibold mb-8 text-foreground/60">Selected Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProjectCard
            title="Upfront"
            description="Organize tasks, track progress, manage projects, and boost productivity effortlessly."
            colorClass="bg-project-purple text-project-purple-foreground"
          />
          
          <ProjectCard
            title="Gerayo"
            description="Easily track your bus, book tickets, and enjoy a hassle-free journey."
            colorClass="bg-project-green text-project-green-foreground"
            size="large"
          />
          
          <ProjectCard
            title="QuoteMate"
            description="Uncover and enjoy inspiring quotes from all over."
            colorClass="bg-project-olive text-project-olive-foreground"
          />
          
          <ProjectCard
            title="Countify"
            description="Count words, characters, and spaces from your PDFs in seconds, fast and easy."
            colorClass="bg-project-gray text-project-gray-foreground"
          />
          
          <ProjectCard
            title="Otto"
            description="A fast, reliable AI for answers, ideas, coding, and more."
            colorClass="bg-project-blue text-project-blue-foreground"
          />
          
          <ProjectCard
            title="Gamezilla"
            description="Discover, explore, and buy your favorite games all in one place."
            colorClass="bg-project-yellow text-project-yellow-foreground"
          />
          
          <ProjectCard
            title="Pen2Print"
            description="Extract Handwritten text from Images in seconds."
            colorClass="bg-project-dark text-project-dark-foreground"
          />
          
          <ProjectCard
            title="GradeWave"
            description="National Examination Results Management System."
            colorClass="bg-muted text-muted-foreground"
          />
        </div>
      </div>
    </section>
  );
};
