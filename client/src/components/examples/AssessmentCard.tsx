import AssessmentCard from '../AssessmentCard';

export default function AssessmentCardExample() {
  return (
    <div className="w-80 space-y-4">
      <AssessmentCard
        id="basketball-fundamentals"
        title="Basketball Fundamentals"
        sport="Basketball"
        progress={0}
        status="not_started"
        estimatedTime="15-20 minutes"
        description="Evaluate your shooting form, dribbling skills, and defensive stance through interactive challenges."
        onStart={(id) => console.log('Start:', id)}
        onContinue={(id) => console.log('Continue:', id)}
        onViewResults={(id) => console.log('View results:', id)}
      />
      
      <AssessmentCard
        id="soccer-skills"
        title="Soccer Skills Assessment"
        sport="Soccer"
        progress={65}
        status="in_progress"
        estimatedTime="10 minutes remaining"
        description="Test your ball control, passing accuracy, and game awareness."
        onStart={(id) => console.log('Start:', id)}
        onContinue={(id) => console.log('Continue:', id)}
        onViewResults={(id) => console.log('View results:', id)}
      />
    </div>
  );
}