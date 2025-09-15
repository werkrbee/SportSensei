import PracticePlanCard from '../PracticePlanCard';

export default function PracticePlanCardExample() {
  return (
    <div className="w-80">
      <PracticePlanCard
        id="basketball-shooting"
        title="Elite Shooting Fundamentals"
        sport="Basketball"
        difficulty="intermediate"
        duration="4 weeks"
        sessions={12}
        focusAreas={["Form Shooting", "Catch & Shoot", "Off Dribble", "Free Throws"]}
        description="Develop consistent shooting mechanics and improve accuracy from various positions on the court through progressive drills."
        onStart={(planId) => console.log('Starting plan:', planId)}
      />
    </div>
  );
}