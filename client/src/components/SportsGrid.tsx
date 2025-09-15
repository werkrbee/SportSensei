import SportCard from "./SportCard";
import basketballImage from "@assets/generated_images/Basketball_court_cinematic_c2972886.png";
import soccerImage from "@assets/generated_images/Soccer_field_aerial_cinematic_55febb6a.png";
import tennisImage from "@assets/generated_images/Tennis_court_dramatic_lighting_af5da995.png";

export default function SportsGrid() {
  // Mock sports data - todo: remove mock functionality
  const sports = [
    {
      id: "basketball",
      name: "Basketball",
      image: basketballImage,
      description: "Master shooting, dribbling, and defensive techniques with personalized drills and skill assessments.",
      difficulty: "intermediate" as const,
      duration: "15-30 min",
      participants: 2500,
      category: "Team Sport"
    },
    {
      id: "soccer",
      name: "Soccer",
      image: soccerImage,
      description: "Develop ball control, passing accuracy, and tactical awareness through comprehensive training programs.",
      difficulty: "beginner" as const,
      duration: "20-40 min",
      participants: 3200,
      category: "Team Sport"
    },
    {
      id: "tennis",
      name: "Tennis",
      image: tennisImage,
      description: "Perfect your serve, improve footwork, and master court positioning with AI-guided practice sessions.",
      difficulty: "advanced" as const,
      duration: "25-45 min",
      participants: 1800,
      category: "Individual Sport"
    },
    {
      id: "lacrosse",
      name: "Lacrosse",
      image: basketballImage, // Using basketball as placeholder
      description: "Learn stick handling, shooting techniques, and game strategy in this fast-paced sport.",
      difficulty: "intermediate" as const,
      duration: "30-50 min",
      participants: 900,
      category: "Team Sport"
    },
    {
      id: "pickleball",
      name: "Pickleball",
      image: tennisImage, // Using tennis as placeholder
      description: "Master the fastest-growing sport with techniques for serving, volleying, and court strategy.",
      difficulty: "beginner" as const,
      duration: "10-25 min",
      participants: 1200,
      category: "Individual Sport"
    },
    {
      id: "football",
      name: "American Football",
      image: soccerImage, // Using soccer as placeholder
      description: "Develop throwing accuracy, catching skills, and tactical understanding of the game.",
      difficulty: "advanced" as const,
      duration: "35-60 min",
      participants: 2100,
      category: "Team Sport"
    }
  ];

  const handleSportSelect = (sportId: string) => {
    console.log(`Selected sport: ${sportId}`);
    // todo: remove mock functionality - Navigate to assessment
  };

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Choose Your Sport</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Select from our comprehensive collection of sports assessments. Each assessment is tailored 
            to your skill level and provides personalized practice recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sports.map((sport) => (
            <SportCard
              key={sport.id}
              {...sport}
              onSelect={handleSportSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}