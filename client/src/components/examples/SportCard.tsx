import SportCard from '../SportCard';
import basketballImage from "@assets/generated_images/Basketball_court_cinematic_c2972886.png";

export default function SportCardExample() {
  return (
    <div className="w-80">
      <SportCard
        id="basketball"
        name="Basketball"
        image={basketballImage}
        description="Master shooting, dribbling, and defensive techniques with personalized drills and skill assessments."
        difficulty="intermediate"
        duration="15-30 min"
        participants={2500}
        category="Team Sport"
        onSelect={(sportId) => console.log('Selected sport:', sportId)}
      />
    </div>
  );
}