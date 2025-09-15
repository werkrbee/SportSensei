import DrillCard from '../DrillCard';
import basketballDrill from "@assets/generated_images/Basketball_dribbling_drill_card_6500087e.png";

export default function DrillCardExample() {
  return (
    <div className="w-64">
      <DrillCard
        id="basketball-dribbling"
        title="Dribbling"
        sport="Basketball"
        image={basketballDrill}
        description="20 touches each hand"
        duration="10 min"
        difficulty="beginner"
        equipment={["Basketball"]}
        onStart={(drillId) => console.log('Starting drill:', drillId)}
      />
    </div>
  );
}