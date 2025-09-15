import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Target } from "lucide-react";

interface DrillCardProps {
  id: string;
  title: string;
  sport: string;
  image: string;
  description: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  equipment?: string[];
  onStart: (drillId: string) => void;
}

export default function DrillCard({
  id,
  title,
  sport,
  image,
  description,
  duration,
  difficulty,
  equipment = [],
  onStart
}: DrillCardProps) {
  const difficultyColors = {
    beginner: 'text-green-400',
    intermediate: 'text-yellow-400',
    advanced: 'text-red-400'
  };

  return (
    <Card className="hover-elevate cursor-pointer transition-all duration-300 hover:scale-[1.02] overflow-hidden bg-white border-2 border-black group">
      {/* Drill Image - Vignelli Style */}
      <div className="relative aspect-[3/4] bg-white">
        <img 
          src={image} 
          alt={`${title} ${sport} drill`}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <CardContent className="p-4 bg-white">
        <div className="space-y-3">
          {/* Title and Sport */}
          <div className="text-center">
            <h3 className="font-bold text-lg text-black uppercase tracking-wider" data-testid={`text-drill-title-${id}`}>
              {title}
            </h3>
            <p className="text-red-600 font-semibold uppercase text-sm tracking-wide">
              {sport} DRILL
            </p>
          </div>

          {/* Description */}
          <p className="text-black text-sm text-center font-medium">
            {description}
          </p>

          {/* Details */}
          <div className="flex items-center justify-between text-xs text-black/70">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Target className="w-3 h-3" />
              <span className={difficultyColors[difficulty]}>{difficulty}</span>
            </div>
          </div>

          {/* Equipment */}
          {equipment.length > 0 && (
            <div className="text-xs text-black/60">
              <span className="font-medium">Equipment: </span>
              {equipment.join(', ')}
            </div>
          )}

          {/* Action Button */}
          <Button 
            className="w-full bg-black text-white hover:bg-black/90 border-2 border-black font-medium uppercase tracking-wide"
            onClick={() => {
              console.log(`Starting drill: ${title}`);
              onStart(id);
            }}
            data-testid={`button-start-drill-${id}`}
          >
            Start Drill
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}