import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bot, Zap, Brain, Target } from "lucide-react";

interface AgentCardProps {
  id: string;
  name: string;
  specialty: string;
  description: string;
  capabilities: string[];
  status: 'available' | 'working' | 'completed';
  icon: 'assessment' | 'practice' | 'drill' | 'analysis';
  onActivate: (agentId: string) => void;
}

export default function AgentCard({
  id,
  name,
  specialty,
  description,
  capabilities,
  status,
  icon,
  onActivate
}: AgentCardProps) {
  const iconComponents = {
    assessment: Brain,
    practice: Target,
    drill: Zap,
    analysis: Bot
  };

  const statusConfig = {
    available: {
      badge: <Badge variant="secondary">Ready</Badge>,
      buttonText: "Activate Agent",
      buttonVariant: "default" as const
    },
    working: {
      badge: <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Working</Badge>,
      buttonText: "View Progress",
      buttonVariant: "outline" as const
    },
    completed: {
      badge: <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Completed</Badge>,
      buttonText: "View Results",
      buttonVariant: "outline" as const
    }
  };

  const IconComponent = iconComponents[icon];

  return (
    <Card className="hover-elevate transition-all duration-300 group">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
              <IconComponent className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg" data-testid={`text-agent-name-${id}`}>
                {name}
              </h3>
              <p className="text-sm text-muted-foreground">{specialty}</p>
            </div>
          </div>
          {statusConfig[status].badge}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>

        {/* Capabilities */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Capabilities:</h4>
          <ul className="space-y-1">
            {capabilities.map((capability, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>{capability}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Button */}
        <Button 
          className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
          variant={statusConfig[status].buttonVariant}
          onClick={() => {
            console.log(`Activating agent: ${name}`);
            onActivate(id);
          }}
          data-testid={`button-activate-${id}`}
        >
          {statusConfig[status].buttonText}
        </Button>
      </CardContent>
    </Card>
  );
}