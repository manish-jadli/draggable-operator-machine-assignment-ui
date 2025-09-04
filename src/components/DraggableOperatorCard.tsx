import React from 'react';
import { User } from 'lucide-react';
import { Operator } from '../types';

interface DraggableOperatorCardProps {
  operator: Operator;
  onDragStart: (type: 'operator', id: string) => void;
  isDragged: boolean;
}

const DraggableOperatorCard: React.FC<DraggableOperatorCardProps> = ({ operator, onDragStart, isDragged }) => {
  return (
    <div
      className={`
        group flex items-center p-4 mb-3 rounded-xl shadow-2xl cursor-grab border border-border
        bg-gradient-to-br from-surface to-background
        transition-all duration-300 ease-in-out transform
        ${isDragged
          ? 'opacity-70 scale-98 border-primary ring-2 ring-primary/50 shadow-inner'
          : 'hover:scale-[1.02] hover:shadow-xl hover:border-primary/50 hover:from-surface/80 hover:to-surface hover:ring-1 hover:ring-primary/30'
        }
        active:cursor-grabbing
      `}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', operator.id);
        onDragStart('operator', operator.id);
      }}
      onDragEnd={() => onDragStart('operator', '')} // Clear dragged item on drag end
      aria-label={`Drag operator ${operator.name}`}
    >
      <User className="w-7 h-7 text-primary mr-4 group-hover:text-accent transition-colors duration-300" />
      <span className="font-medium text-text text-lg group-hover:text-white transition-colors duration-300">{operator.name}</span>
    </div>
  );
};

export default DraggableOperatorCard;
