import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Target, Clock, Users } from "lucide-react";

interface PracticePlanCardProps {
  id: string;
  title: string;
  sport: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  sessions: number;
  focusAreas: string[];
  description: string;
  onStart: (planId: string) => void;
}

export default function PracticePlanCard({
  id,
  title,
  sport,
  difficulty,
  duration,
  sessions,
  focusAreas,
  description,
  onStart
}: PracticePlanCardProps) {
  const difficultyColors = {
    beginner: 'bg-green-500/20 text-green-400 border-green-500/30',
    intermediate: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    advanced: 'bg-red-500/20 text-red-400 border-red-500/30'
  };

  return (
    <Card className="hover-elevate transition-all duration-200 group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg mb-1" data-testid={`text-plan-title-${id}`}>
              {title}
            </h3>
            <p className="text-sm text-muted-foreground">{sport}</p>
          </div>
          <Badge className={difficultyColors[difficulty]} data-testid={`badge-difficulty-${difficulty}`}>
            {difficulty}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>

        {/* Plan Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{sessions} sessions</span>
          </div>
        </div>

        {/* Focus Areas */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Target className="w-4 h-4" />
            <span>Focus Areas:</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {focusAreas.map((area, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {area}
              </Badge>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <Button 
          className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
          variant="outline"
          onClick={() => {
            console.log(`Starting practice plan: ${title}`);
            onStart(id);
          }}
          data-testid={`button-start-plan-${id}`}
        >
          <Users className="w-4 h-4 mr-2" />
          Start Practice Plan
        </Button>
      </CardContent>
    </Card>
  );
}