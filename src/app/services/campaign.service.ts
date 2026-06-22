import { Injectable } from '@angular/core';
import { Campaign } from '../models/campaign.model';

@Injectable({
    providedIn: 'root'
})
export class CampaignService {

    private campaigns: Campaign[] = [
        {
            id: '1',
            title: 'Campanha Nacional de Influenza',
            description: 'Vacinação para crianças de 6 meses a 5 anos.',
            endDate: '2026-07-30'
        },
        {
            id: '2',
            title: 'Atualização da Caderneta Infantil',
            description: 'Atualização de vacinas em atraso.',
            endDate: '2026-08-15'
        }
    ];

    getCampaigns(): Campaign[] {
        return this.campaigns;
    }
}