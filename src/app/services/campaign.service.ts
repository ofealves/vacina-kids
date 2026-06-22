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
        }
    ];

    getCampaigns(): Campaign[] {
        return this.campaigns;
    }
}