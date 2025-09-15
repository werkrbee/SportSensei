import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Users, Trophy } from "lucide-react";

interface RoleSelectorProps {
  selectedRole?: 'athlete' | 'parent' | 'coach';
  onRoleSelect: (role: 'athlete' | 'parent' | 'coach') => void;
}

export default function RoleSelector({ selectedRole, onRoleSelect }: RoleSelectorProps) {
  const roles = [
    {
      id: 'athlete' as const,
      title: 'Athlete',
      description: 'Individual training and skill development',
      icon: User,
      features: ['Personal assessments', 'Custom practice plans', 'Progress tracking', 'Skill analytics']
    },
    {
      id: 'parent' as const,
      title: 'Parent',
      description: 'Support your child\'s athletic journey',
      icon: Users,
      features: ['Monitor progress', 'Track multiple children', 'Coach communication', 'Growth insights']
    },
    {
      id: 'coach' as const,
      title: 'Coach',
      description: 'Manage teams and develop players',
      icon: Trophy,
      features: ['Team management', 'Player assessments', 'Training programs', 'Performance analytics']
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Choose Your Role</h2>
        <p className="text-muted-foreground">
          Select how you'll be using SportsCopilot to get the most relevant experience
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {roles.map((role) => {
          const Icon = role.icon;
          const isSelected = selectedRole === role.id;
          
          return (
            <Card 
              key={role.id}
              className={`hover-elevate cursor-pointer transition-all duration-200 ${
                isSelected ? 'ring-2 ring-primary bg-primary/5' : ''
              }`}
              onClick={() => {
                console.log(`Selected role: ${role.id}`);
                onRoleSelect(role.id);
              }}
              data-testid={`card-role-${role.id}`}
            >
              <CardContent className="p-6 text-center space-y-4">
                <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${
                  isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted'
                }`}>
                  <Icon className="w-8 h-8" />
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-2">{role.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {role.description}
                  </p>
                </div>

                <ul className="space-y-2 text-sm text-left">
                  {role.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {isSelected && (
                  <Button className="w-full mt-4" data-testid={`button-continue-${role.id}`}>
                    Continue as {role.title}
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}