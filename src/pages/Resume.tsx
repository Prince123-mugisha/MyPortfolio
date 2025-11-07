import { Navigation } from "@/components/Navigation";
import { Experience } from "@/components/Experience";
import { Workbox } from "@/components/Workbox";

const Resume = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h1 className="text-5xl font-bold mb-6">Resume</h1>
          <p className="text-xl text-foreground/60 mb-12">
            Frontend developer with a passion for creating beautiful and functional web applications.
          </p>
        </div>

        <Experience />
        <Workbox />
      </main>
    </div>
  );
};

export default Resume;
