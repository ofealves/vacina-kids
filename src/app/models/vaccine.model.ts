export interface Vaccine {
    id: string;
    childId: string;
    name: string;
    dueDate: string;
    appliedDate?: string;
    status: 'completed' | 'pending' | 'overdue';
}