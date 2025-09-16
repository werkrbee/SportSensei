import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Star } from "lucide-react";
import heroImage from "@assets/generated_images/Sports_hero_image_Netflix-style_a15a783e.png";

export default function HeroSection() {
  return (
    <section className="relative h-[70vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20">
        <div className="max-w-2xl">
          <Badge variant="secondary" className="mb-4">
            <Star className="w-3 h-3 mr-1" />
            AI-Powered Assessment
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Your Personal
            <span className="text-primary block">AI Training Team</span>
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Three specialized AI agents work together to assess your skills, design practice plans, 
            and guide your training. Experience the future of personalized athletic development.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="group" data-testid="button-start-assessment">
              <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
              Start Your Assessment
            </Button>
            <Button variant="outline" size="lg" className="backdrop-blur-sm bg-background/20" data-testid="button-learn-more">
              Learn More
            </Button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 pt-8 border-t border-border/20">
            <div>
              <p className="text-2xl font-bold text-primary">15K+</p>
              <p className="text-sm text-muted-foreground">Athletes Trained</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">8</p>
              <p className="text-sm text-muted-foreground">Sports Covered</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">95%</p>
              <p className="text-sm text-muted-foreground">Improvement Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}