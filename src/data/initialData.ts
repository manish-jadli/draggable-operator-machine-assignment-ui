import { Operator, Machine } from '../types';

export const initialOperators: Operator[] = [
  { id: 'op1', name: 'Alice Smith', assignedMachineIds: [] },
  { id: 'op2', name: 'Bob Johnson', assignedMachineIds: [] },
  { id: 'op3', name: 'Charlie Brown', assignedMachineIds: [] },
  { id: 'op4', name: 'Diana Prince', assignedMachineIds: [] },
  { id: 'op5', name: 'Eve Adams', assignedMachineIds: [] },
  { id: 'op6', name: 'Frank White', assignedMachineIds: [] },
  { id: 'op7', name: 'Grace Hopper', assignedMachineIds: [] },
];

export const initialMachines: Machine[] = [
  { id: 'm1', name: 'CNC Lathe 1', assignedOperatorIds: [] },
  { id: 'm2', name: 'Milling Machine 2', assignedOperatorIds: [] },
  { id: 'm3', name: 'Grinding Station 3', assignedOperatorIds: [] },
  { id: 'm4', name: 'Assembly Line 4', assignedOperatorIds: [] },
  { id: 'm5', name: 'Welding Robot 5', assignedOperatorIds: [] },
];
