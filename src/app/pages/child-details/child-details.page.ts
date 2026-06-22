import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/angular/standalone';

import { ActivatedRoute } from '@angular/router';

import { ChildService } from '../../services/child.service';
import { VaccineService } from '../../services/vaccine.service';

import { Child } from '../../models/child.model';
import { Vaccine } from '../../models/vaccine.model';

@Component({
  selector: 'app-child-details',
  templateUrl: './child-details.page.html',
  styleUrls: ['./child-details.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent
  ]
})
export class ChildDetailsPage implements OnInit {

  child?: Child;
  vaccines: Vaccine[] = [];

  constructor(
    private route: ActivatedRoute,
    private childService: ChildService,
    private vaccineService: VaccineService
  ) { }

  ngOnInit() {

    const id =
      this.route.snapshot.paramMap.get('id');

    if (!id) return;

    this.child =
      this.childService.getById(id);

    this.vaccines =
      this.vaccineService.getByChild(id);
  }
}