import { Injectable } from '@angular/core';
import { Child } from '../models/child.model';

@Injectable({
    providedIn: 'root'
})
export class ChildService {

    private children: Child[] = [
        {
            id: '1',
            name: 'Lucas',
            birthDate: '2022-03-15'
        },
        {
            id: '2',
            name: 'Ana',
            birthDate: '2024-10-20'
        }
    ];

    getById(id: string): Child | undefined {
        return this.children.find(
            child => child.id === id
        );
    }

    getChildren(): Child[] {
        return this.children;
    }
}

