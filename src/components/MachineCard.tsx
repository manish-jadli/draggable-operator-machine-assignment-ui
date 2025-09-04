import React, { useState } from 'react';
import { Wrench, XCircle } from 'lucide-react';
import { Machine, Operator } from '../types';

interface MachineCardProps {
  machine: Machine;
  assignedOperators: Operator[];
  onDragStart: (type: 'operator', id: string) => void;
  onDrop: (targetType: 'machine', targetId: string) => void;
  unassignOperatorFromMachine: (operatorId: string, machineId: string) => void;
  draggedItem: { type: 'operator'; id: string } | null;
}

const MachineCard: React.FC<MachineCardProps> = ({
  machine,
  assignedOperators,
  onDragStart,
  onDrop,
  unassignOperatorFromMachine,
  draggedItem,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (draggedItem?.type === 'operator') {
      setIsDragOver(true);
    }
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const operatorId = e.dataTransfer.getData('text/plain');
    if (operatorId) {
      onDrop('machine', machine.id);
    }
  };

  return (
    <div
      className={`
        bg-gradient-to-br from-surface to-surface/80 p-6 rounded-xl shadow-2xl mb-6
        transition-all duration-300 ease-in-out
        ${isDragOver ? 'border-2 border-secondary ring-4 ring-secondary/40 bg-surface/90 scale-[1.005]' : 'border border-border'}
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      aria-label={`Machine ${machine.name} drop target`}
    >
      <div className="flex items-center mb-4">
        <Wrench className="w-8 h-8 text-secondary mr-3" />
        <h3 className="text-2xl font-bold text-text">{machine.name}</h3>
      </div>
      <p className="text-textSecondary text-sm mb-4">
        Assigned Operators ({assignedOperators.length}):
      </p>
      <div className="space-y-3 min-h-[80px]">
        {assignedOperators.length === 0 ? (
          <p className="text-textSecondary italic text-sm p-3 bg-background rounded-lg border border-border">No operators assigned. Drag here to assign.</p>
        ) : (
          assignedOperators.map((operator) => (
            <div
              key={operator.id}
              className="flex items-center justify-between bg-background p-3 rounded-lg shadow-md border border-border group
                         hover:bg-background/80 hover:shadow-lg transition-all duration-200"
            >
              <span className="text-text text-base font-medium">{operator.name}</span>
              <button
                onClick={() => unassignOperatorFromMachine(operator.id, machine.id)}
                className="text-textSecondary hover:text-error transition-colors duration-200 p-1 rounded-full hover:bg-error/20
                           focus:outline-none focus:ring-2 focus:ring-error/50"
                aria-label={`Unassign ${operator.name} from ${machine.name}`}
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MachineCard;
