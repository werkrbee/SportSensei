import { useState } from 'react';
import RoleSelector from '../RoleSelector';

export default function RoleSelectorExample() {
  const [selectedRole, setSelectedRole] = useState<'athlete' | 'parent' | 'coach' | undefined>();

  return (
    <div className="p-6">
      <RoleSelector
        selectedRole={selectedRole}
        onRoleSelect={setSelectedRole}
      />
    </div>
  );
}