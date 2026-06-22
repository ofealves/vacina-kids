import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle
} from '@ionic/angular/standalone';

import { ChildService } from '../../services/child.service';
import { VaccineService } from '../../services/vaccine.service';
import { CampaignService } from '../../services/campaign.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle
  ]
})
export class DashboardPage implements OnInit {

  totalChildren = 0;
  pendingVaccines = 0;
  overdueVaccines = 0;
  activeCampaigns = 0;

  constructor(
    private childService: ChildService,
    private vaccineService: VaccineService,
    private campaignService: CampaignService,
    private router: Router
  ) { }

  goToChildren() {
  this.router.navigate(['/children']);
}

goToCampaigns() {
  this.router.navigate(['/campaigns']);
}

  ngOnInit() {

    this.totalChildren =
      this.childService.getChildren().length;

    const vaccines =
      this.vaccineService.getVaccines();

    this.pendingVaccines =
      vaccines.filter(v => v.status === 'pending').length;

    this.overdueVaccines =
      vaccines.filter(v => v.status === 'overdue').length;

    this.activeCampaigns =
      this.campaignService.getCampaigns().length;
  }
}

