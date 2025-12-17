import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonItem, IonLabel, IonList, IonInput, IonInputPasswordToggle } from '@ionic/angular/standalone';
import { Identity } from '../service/identity/identity';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton, IonItem, IonList, IonInput, IonInputPasswordToggle]
})
export class LoginPage implements OnInit {
  email: string = '';
  password: string = '';
  error: string = '';


  constructor(private identity: Identity) { }

  ngOnInit() {
   
  }
  login(email: string, password: string) {
    this.identity.login(email, password);
  }


}
