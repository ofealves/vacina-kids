import { Injectable } from '@angular/core';
import { Vaccine } from '../models/vaccine.model';

@Injectable({
    providedIn: 'root'
})
export class VaccineService {

    private vaccines: Vaccine[] = [
        {
            id: '1',
            childId: '1',
            name: 'BCG',
            dueDate: '2022-03-15',
            appliedDate: '2022-03-15',
            status: 'completed'
        },
        {
            id: '2',
            childId: '1',
            name: 'Tríplice Viral',
            dueDate: '2026-05-01',
            status: 'overdue'
        },
        {
            id: '3',
            childId: '2',
            name: 'Rotavírus',
            dueDate: '2026-08-15',
            status: 'pending'
        }
    ];

    getVaccines(): Vaccine[] {
        return this.vaccines;
    }
}