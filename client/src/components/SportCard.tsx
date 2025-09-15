import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Users, TrendingUp } from "lucide-react";

interface SportCardProps {
  id: string;
  name: string;
  image: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  participants: number;
  category: string;
  onSelect: (sportId: string) => void;
}

export default function SportCard({ 
  id, 
  name, 
  image, 
  description, 
  difficulty, 
  duration, 
  participants, 
  category,
  onSelect 
}: SportCardProps) {
  const difficultyColors = {
    beginner: 'bg-green-500/20 text-green-400 border-green-500/30',
    intermediate: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    advanced: 'bg-red-500/20 text-red-400 border-red-500/30'
  };

  return (
    <Card className="group hover-elevate cursor-pointer transition-all duration-300 hover:scale-[1.02] overflow-hidden">
      <div className="relative">
        {/* Sport Image */}
        <div 
          className="h-48 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {/* Category Badge */}
          <Badge variant="secondary" className="absolute top-3 left-3 bg-background/80 backdrop-blur-sm">
            {category}
          </Badge>
          
          {/* Difficulty Badge */}
          <Badge 
            className={`absolute top-3 right-3 ${difficultyColors[difficulty]} backdrop-blur-sm`}
            data-testid={`badge-difficulty-${difficulty}`}
          >
            {difficulty}
          </Badge>
        </div>

        {/* Content */}
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold mb-2" data-testid={`text-sport-name-${id}`}>
            {name}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {description}
          </p>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{participants.toLocaleString()}+ players</span>
            </div>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              <span>Popular</span>
            </div>
          </div>

          <Button 
            className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
            variant="outline"
            onClick={() => {
              console.log(`Starting assessment for ${name}`);
              onSelect(id);
            }}
            data-testid={`button-select-sport-${id}`}
          >
            Start Assessment
          </Button>
        </CardContent>
      </div>
    </Card>
  );
}