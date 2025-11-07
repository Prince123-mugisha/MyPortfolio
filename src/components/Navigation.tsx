import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Globe, MapPin } from "lucide-react";
import { NavLink } from "@/components/NavLink";

export const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <NavLink to="/" className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" />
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
              <NavLink 
                to="/resume" 
                className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
                activeClassName="text-foreground"
              >
                Resume
              </NavLink>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4 text-sm text-foreground/60">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                <span>Kigali, Rwanda</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe className="h-4 w-4" />
                <span>English</span>
              </div>
            </div>
            
            <Button 
              className="rounded-full px-6 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Let's Talk
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
