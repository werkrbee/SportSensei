import AgentCard from "./AgentCard";

export default function AgentsGrid() {
  // Mock agents data - todo: remove mock functionality
  const agents = [
    {
      id: "assessment-agent",
      name: "Assessment Agent",
      specialty: "Skill Evaluation Specialist",
      description: "Analyzes your current abilities across multiple dimensions and identifies specific areas for improvement through comprehensive testing and video analysis.",
      capabilities: [
        "Video movement analysis", 
        "Performance metrics tracking", 
        "Skill gap identification", 
        "Personalized recommendations"
      ],
      status: "available" as const,
      icon: "assessment" as const
    },
    {
      id: "practice-agent",
      name: "Practice Plan Agent", 
      specialty: "Training Program Designer",
      description: "Creates customized practice schedules and workout plans based on your assessment results, current skill level, and training goals.",
      capabilities: [
        "Custom workout plans",
        "Progressive difficulty scaling", 
        "Time-optimized sessions",
        "Goal-oriented training"
      ],
      status: "available" as const,
      icon: "practice" as const
    },
    {
      id: "drill-agent",
      name: "Drill Agent",
      specialty: "Exercise Optimization Expert", 
      description: "Recommends specific drills and exercises tailored to your weaknesses and provides real-time feedback during practice sessions.",
      capabilities: [
        "Drill recommendation engine",
        "Real-time form correction",
        "Difficulty adaptation", 
        "Progress monitoring"
      ],
      status: "available" as const,
      icon: "drill" as const
    }
  ];

  const handleAgentActivation = (agentId: string) => {
    console.log(`Activated agent: ${agentId}`);
    // todo: remove mock functionality - Navigate to agent interface
  };

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Your AI Training Team</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Three specialized AI agents work together to provide you with comprehensive athletic development. 
            Each agent focuses on a specific aspect of your training journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <AgentCard
              key={agent.id}
              {...agent}
              onActivate={handleAgentActivation}
            />
          ))}
        </div>

        {/* Agent Workflow Visualization */}
        <div className="mt-16 p-8 bg-card rounded-lg border">
          <h3 className="text-xl font-semibold mb-6 text-center">How Your Agents Work Together</h3>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-primary">1</span>
              </div>
              <h4 className="font-semibold mb-2">Assessment</h4>
              <p className="text-sm text-muted-foreground">
                Assessment Agent evaluates your current skill level and identifies improvement areas
              </p>
            </div>
            
            <div className="hidden md:block w-8 h-px bg-border"></div>
            <div className="md:hidden h-8 w-px bg-border"></div>
            
            <div className="flex-1 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-primary">2</span>
              </div>
              <h4 className="font-semibold mb-2">Planning</h4>
              <p className="text-sm text-muted-foreground">
                Practice Plan Agent creates a customized training program based on your assessment
              </p>
            </div>
            
            <div className="hidden md:block w-8 h-px bg-border"></div>
            <div className="md:hidden h-8 w-px bg-border"></div>
            
            <div className="flex-1 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-primary">3</span>
              </div>
              <h4 className="font-semibold mb-2">Execution</h4>
              <p className="text-sm text-muted-foreground">
                Drill Agent guides you through exercises with real-time feedback and adjustments
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}