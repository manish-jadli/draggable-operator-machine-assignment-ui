import React, { useState, useCallback } from 'react';
import { initialOperators, initialMachines } from './data/initialData';
import { Operator, Machine } from './types';
import Header from './components/Header';
import UnassignedOperatorsColumn from './components/UnassignedOperatorsColumn';
import MachineAssignmentColumn from './components/MachineAssignmentColumn';

function App() {
  const [operators, setOperators] = useState<Operator[]>(initialOperators);
  const [machines, setMachines] = useState<Machine[]>(initialMachines);
  const [draggedItem, setDraggedItem] = useState<{ type: 'operator'; id: string } | null>(null);

  const handleDragStart = useCallback((type: 'operator', id: string) => {
    setDraggedItem({ type, id });
  }, []);

  const handleDrop = useCallback((targetType: 'machine' | 'unassigned', targetId: string | null) => {
    if (!draggedItem || draggedItem.type !== 'operator') return;

    const operatorId = draggedItem.id;

    if (targetType === 'machine' && targetId) {
      // Assign operator to a specific machine
      setOperators(prevOperators =>
        prevOperators.map(op =>
          op.id === operatorId
            ? { ...op, assignedMachineIds: [...new Set([...op.assignedMachineIds, targetId])] }
            : op
        )
      );
      setMachines(prevMachines =>
        prevMachines.map(machine =>
          machine.id === targetId
            ? { ...machine, assignedOperatorIds: [...new Set([...machine.assignedOperatorIds, operatorId])] }
            : machine
        )
      );
    } else if (targetType === 'unassigned') {
      // Unassign operator from all machines
      setOperators(prevOperators =>
        prevOperators.map(op =>
          op.id === operatorId
            ? { ...op, assignedMachineIds: [] }
            : op
        )
      );
      setMachines(prevMachines =>
        prevMachines.map(machine => ({
          ...machine,
          assignedOperatorIds: machine.assignedOperatorIds.filter(opId => opId !== operatorId),
        }))
      );
    }
    setDraggedItem(null); // Reset dragged item
  }, [draggedItem]);

  // Function to unassign an operator from a specific machine
  const unassignOperatorFromMachine = useCallback((operatorId: string, machineId: string) => {
    setOperators(prevOperators =>
      prevOperators.map(op =>
        op.id === operatorId
          ? { ...op, assignedMachineIds: op.assignedMachineIds.filter(mid => mid !== machineId) }
          : op
      )
    );
    setMachines(prevMachines =>
      prevMachines.map(machine =>
        machine.id === machineId
          ? { ...machine, assignedOperatorIds: machine.assignedOperatorIds.filter(opId => opId !== operatorId) }
          : machine
      )
    );
  }, []);

  const unassignedOperators = operators.filter(op => op.assignedMachineIds.length === 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-surface to-background text-text font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <UnassignedOperatorsColumn
            operators={unassignedOperators}
            onDragStart={handleDragStart}
            onDropUnassign={handleDrop}
            draggedItem={draggedItem}
          />
          <div className="lg:col-span-2">
            <MachineAssignmentColumn
              machines={machines}
              operators={operators}
              onDragStart={handleDragStart}
              onDrop={handleDrop}
              unassignOperatorFromMachine={unassignOperatorFromMachine}
              draggedItem={draggedItem}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
