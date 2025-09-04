export interface Operator {
  id: string;
  name: string;
  assignedMachineIds: string[];
}

export interface Machine {
  id: string;
  name: string;
  assignedOperatorIds: string[];
}
