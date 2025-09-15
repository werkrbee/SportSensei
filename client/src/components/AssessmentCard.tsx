import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, CheckCircle, PlayCircle } from "lucide-react";

interface AssessmentCardProps {
  id: string;
  title: string;
  sport: string;
  progress: number;
  status: 'not_started' | 'in_progress' | 'completed';
  estimatedTime: string;
  description: string;
  onStart: (assessmentId: string) => void;
  onContinue: (assessmentId: string) => void;
  onViewResults: (assessmentId: string) => void;
}

export default function AssessmentCard({
  id,
  title,
  sport,
  progress,
  status,
  estimatedTime,
  description,
  onStart,
  onContinue,
  onViewResults
}: AssessmentCardProps) {
  const statusConfig = {
    not_started: {
      badge: <Badge variant="secondary">Ready to Start</Badge>,
      action: (
        <Button 
          className="w-full" 
          onClick={() => {
            console.log(`Starting assessment: ${title}`);
            onStart(id);
          }}
          data-testid={`button-start-${id}`}
        >
          <PlayCircle className="w-4 h-4 mr-2" />
          Start Assessment
        </Button>
      )
    },
    in_progress: {
      badge: <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">In Progress</Badge>,
      action: (
        <Button 
          className="w-full" 
          onClick={() => {
            console.log(`Continuing assessment: ${title}`);
            onContinue(id);
          }}
          data-testid={`button-continue-${id}`}
        >
          Continue Assessment
        </Button>
      )
    },
    completed: {
      badge: (
        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
          <CheckCircle className="w-3 h-3 mr-1" />
          Completed
        </Badge>
      ),
      action: (
        <Button 
          variant="outline" 
          className="w-full"
          onClick={() => {
            console.log(`Viewing results for: ${title}`);
            onViewResults(id);
          }}
          data-testid={`button-view-results-${id}`}
        >
          View Results
        </Button>
      )
    }
  };

  return (
    <Card className="hover-elevate transition-all duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg mb-1" data-testid={`text-assessment-title-${id}`}>
              {title}
            </h3>
            <p className="text-sm text-muted-foreground">{sport}</p>
          </div>
          {statusConfig[status].badge}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>

        {/* Progress Bar for in-progress assessments */}
        {status === 'in_progress' && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {/* Time Estimate */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>{estimatedTime}</span>
        </div>

        {/* Action Button */}
        {statusConfig[status].action}
      </CardContent>
    </Card>
  );
}