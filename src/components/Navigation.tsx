import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Globe, MapPin } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import myImage from "@/Assets/IMG_3007 (2).png"

export const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <NavLink to="/" className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={myImage} alt="User Avatar" />
                <AvatarFallback>YN</AvatarFallback>
              </Avatar>
            </NavLink>
            
            <div className="hidden md:flex items-center gap-6">
              <NavLink 
                to="/" 
                className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
                activeClassName="text-foreground"
              >
                Home
              </NavLink>
              <a
                href="https://docs.google.com/document/d/1xXqGB8W7h2Bm6GW6Se48_Dcaf9ERHm8kgHFzQjq615o/edit?tab=t.0"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
              >
                Resume
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4 text-sm text-foreground/60">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                <span>Kigali, Rwanda</span>
              </div>
            </div>
            
            <a
              href="https://calendar.app.google/xiXzCT8VdNRmRBZi9"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button 
                className="rounded-full px-6 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Let's Talk
              </Button>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
