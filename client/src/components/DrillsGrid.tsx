import DrillCard from "./DrillCard";
import basketballDrill from "@assets/generated_images/Basketball_dribbling_drill_card_6500087e.png";
import soccerDrill from "@assets/generated_images/Soccer_passing_drill_card_3c048be9.png";
import tennisDrill from "@assets/generated_images/Tennis_serve_drill_card_0953a261.png";
import footballDrill from "@assets/generated_images/Football_throwing_drill_card_cbcbc4db.png";

export default function DrillsGrid() {
  // Mock drills data - todo: remove mock functionality
  const drills = [
    {
      id: "basketball-dribbling",
      title: "Dribbling",
      sport: "Basketball",
      image: basketballDrill,
      description: "20 touches each hand",
      duration: "10 min",
      difficulty: "beginner" as const,
      equipment: ["Basketball"]
    },
    {
      id: "soccer-passing",
      title: "Passing",
      sport: "Soccer",
      image: soccerDrill,
      description: "5 yard precision passes",
      duration: "15 min",
      difficulty: "intermediate" as const,
      equipment: ["Soccer ball", "Cones"]
    },
    {
      id: "tennis-serving",
      title: "Serving",
      sport: "Tennis",
      image: tennisDrill,
      description: "10 serves to each corner",
      duration: "20 min",
      difficulty: "advanced" as const,
      equipment: ["Tennis racket", "Tennis balls"]
    },
    {
      id: "football-throwing",
      title: "Throwing",
      sport: "Football",
      image: footballDrill,
      description: "15 yard accuracy throws",
      duration: "12 min",
      difficulty: "intermediate" as const,
      equipment: ["Football", "Target"]
    }
  ];

  const handleDrillStart = (drillId: string) => {
    console.log(`Started drill: ${drillId}`);
    // todo: remove mock functionality - Navigate to drill execution
  };

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Practice Drills</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Master fundamental skills with our curated collection of proven drills. 
            Each drill is designed to build specific techniques and muscle memory.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {drills.map((drill) => (
            <DrillCard
              key={drill.id}
              {...drill}
              onStart={handleDrillStart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}