import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Clock, Target, Award, PlayCircle } from "lucide-react";
import AssessmentCard from "./AssessmentCard";
import PracticePlanCard from "./PracticePlanCard";

export default function Dashboard() {
  // Mock user data - todo: remove mock functionality
  const mockUser = {
    name: "Alex Chen",
    role: "athlete",
    currentSport: "Basketball",
    level: "Intermediate",
    weeklyGoal: 4,
    completedSessions: 3
  };

  // Mock assessments data - todo: remove mock functionality
  const mockAssessments = [
    {
      id: "basketball-fundamentals",
      title: "Basketball Fundamentals",
      sport: "Basketball",
      progress: 85,
      status: "in_progress" as const,
      estimatedTime: "5 minutes remaining",
      description: "Evaluate your shooting form, dribbling skills, and defensive stance."
    },
    {
      id: "soccer-skills",
      title: "Soccer Skills Assessment",
      sport: "Soccer",
      progress: 0,
      status: "not_started" as const,
      estimatedTime: "15-20 minutes",
      description: "Test your ball control, passing accuracy, and game awareness."
    }
  ];

  // Mock practice plans data - todo: remove mock functionality
  const mockPracticePlans = [
    {
      id: "basketball-shooting",
      title: "Elite Shooting Program",
      sport: "Basketball",
      difficulty: "intermediate" as const,
      duration: "4 weeks",
      sessions: 12,
      focusAreas: ["Form Shooting", "Catch & Shoot", "Off Dribble"],
      description: "Develop consistent shooting mechanics and improve accuracy."
    }
  ];

  const weeklyProgress = (mockUser.completedSessions / mockUser.weeklyGoal) * 100;

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {mockUser.name}!</h1>
          <p className="text-muted-foreground">
            Continue your {mockUser.currentSport} journey • {mockUser.level} Level
          </p>
        </div>
        <Button size="lg" data-testid="button-new-assessment">
          <PlayCircle className="w-4 h-4 mr-2" />
          Start New Assessment
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Progress</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockUser.completedSessions}/{mockUser.weeklyGoal}</div>
            <p className="text-xs text-muted-foreground mb-2">Training sessions</p>
            <Progress value={weeklyProgress} className="h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7 days</div>
            <p className="text-xs text-muted-foreground">Keep it up!</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Skill Rating</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">Badges earned</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Assessments */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Your Assessments</h2>
            <Badge variant="secondary">{mockAssessments.length} active</Badge>
          </div>
          <div className="space-y-4">
            {mockAssessments.map((assessment) => (
              <AssessmentCard
                key={assessment.id}
                {...assessment}
                onStart={(id) => console.log('Start assessment:', id)}
                onContinue={(id) => console.log('Continue assessment:', id)}
                onViewResults={(id) => console.log('View results:', id)}
              />
            ))}
          </div>
        </div>

        {/* Practice Plans */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Practice Plans</h2>
            <Badge variant="secondary">{mockPracticePlans.length} active</Badge>
          </div>
          <div className="space-y-4">
            {mockPracticePlans.map((plan) => (
              <PracticePlanCard
                key={plan.id}
                {...plan}
                onStart={(id) => console.log('Start practice plan:', id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}