import AgentCard from '../AgentCard';

export default function AgentCardExample() {
  return (
    <div className="w-80 space-y-4">
      <AgentCard
        id="assessment-agent"
        name="Assessment Agent"
        specialty="Skill Evaluation Specialist"
        description="Analyzes your current abilities and identifies areas for improvement through comprehensive testing."
        capabilities={["Video analysis", "Performance metrics", "Skill gap identification", "Personalized recommendations"]}
        status="available"
        icon="assessment"
        onActivate={(id) => console.log('Activated:', id)}
      />
      
      <AgentCard
        id="practice-agent"
        name="Practice Plan Agent"
        specialty="Training Program Designer"
        description="Creates customized practice schedules based on your assessment results and goals."
        capabilities={["Custom workout plans", "Progressive difficulty", "Time optimization", "Goal tracking"]}
        status="working"
        icon="practice"
        onActivate={(id) => console.log('Activated:', id)}
      />
    </div>
  );
}