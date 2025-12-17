import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonInputPasswordToggle, IonButton, IonInput} from '@ionic/angular/standalone';
import { Identity } from '../service/identity/identity';


@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonList, IonItem, IonInputPasswordToggle, IonButton, IonInput,]
})
export class RegisterPage implements OnInit {

error: string = '';
email: any;
password: any;
alertButtons: any;

  constructor(private identity: Identity) { }

  ngOnInit() {
  }

  register(email: string, password: string) {
    this.identity.register(email, password);
  }
}
