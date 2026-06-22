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

import { Router } from '@angular/router';

import { ChildService } from '../../services/child.service';
import { Child } from '../../models/child.model';

@Component({
  selector: 'app-children',
  templateUrl: './children.page.html',
  styleUrls: ['./children.page.scss'],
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
export class ChildrenPage implements OnInit {

  children: Child[] = [];

  constructor(
    private childService: ChildService,
    private router: Router
  ) { }

  ngOnInit() {
    this.children = this.childService.getChildren();
  }

  openChild(id: string) {
    this.router.navigate(['/child-details', id]);
  }
}