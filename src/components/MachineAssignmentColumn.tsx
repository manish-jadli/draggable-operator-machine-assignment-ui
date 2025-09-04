import React from 'react';
import { Settings } from 'lucide-react';
import { Machine, Operator } from '../types';
import MachineCard from './MachineCard';

interface MachineAssignmentColumnProps {
  machines: Machine[];
  operators: Operator[];
  onDragStart: (type: 'operator', id: string) => void;
  onDrop: (targetType: 'machine', targetId: string) => void;
  unassignOperatorFromMachine: (operatorId: string, machineId: string) => void;
  draggedItem: { type: 'operator'; id: string } | null;
}

const MachineAssignmentColumn: React.FC<MachineAssignmentColumnProps> = ({
  machines,
  operators,
  onDragStart,
  onDrop,
  unassignOperatorFromMachine,
  draggedItem,
}) => {
  return (
    <div className="bg-surface p-6 rounded-xl shadow-xl border border-border">
      <div className="flex items-center mb-6">
        <Settings className="w-8 h-8 text-primary mr-3" />
        <h2 className="text-2xl font-bold text-text">Machine Assignments</h2>
      </div>
      <div className="space-y-6">
        {machines.length === 0 ? (
          <p className="text-textSecondary italic text-center py-8 p-3 bg-background rounded-lg border border-border">No machines available for assignment.</p>
        ) : (
          machines.map((machine) => {
            const assignedOperators = operators.filter((op) =>
              machine.assignedOperatorIds.includes(op.id)
            );
            return (
              <MachineCard
                key={machine.id}
                machine={machine}
                assignedOperators={assignedOperators}
                onDragStart={onDragStart}
                onDrop={onDrop}
                unassignOperatorFromMachine={unassignOperatorFromMachine}
                draggedItem={draggedItem}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

export default MachineAssignmentColumn;
