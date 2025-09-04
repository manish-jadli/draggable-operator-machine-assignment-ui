import React, { useState } from 'react';
import { Users } from 'lucide-react';
import { Operator } from '../types';
import DraggableOperatorCard from './DraggableOperatorCard';

interface UnassignedOperatorsColumnProps {
  operators: Operator[];
  onDragStart: (type: 'operator', id: string) => void;
  onDropUnassign: (targetType: 'unassigned') => void;
  draggedItem: { type: 'operator'; id: string } | null;
}

const UnassignedOperatorsColumn: React.FC<UnassignedOperatorsColumnProps> = ({
  operators,
  onDragStart,
  onDropUnassign,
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
      onDropUnassign('unassigned');
    }
  };

  return (
    <div
      className={`
        bg-gradient-to-br from-background to-surface/50 p-6 rounded-xl shadow-xl
        transition-all duration-300 ease-in-out
        ${isDragOver ? 'border-2 border-accent ring-4 ring-accent/40 bg-surface/70 scale-[1.005]' : 'border border-border'}
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      aria-label="Unassigned operators drop target"
    >
      <div className="flex items-center mb-6">
        <Users className="w-8 h-8 text-accent mr-3" />
        <h2 className="text-2xl font-bold text-text">Unassigned Operators</h2>
      </div>
      <div className="space-y-4 min-h-[200px]">
        {operators.length === 0 ? (
          <p className="text-textSecondary italic text-center py-8 p-3 bg-background rounded-lg border border-border">All operators are assigned! Drag here to unassign.</p>
        ) : (
          operators.map((operator) => (
            <DraggableOperatorCard
              key={operator.id}
              operator={operator}
              onDragStart={onDragStart}
              isDragged={draggedItem?.id === operator.id}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default UnassignedOperatorsColumn;
