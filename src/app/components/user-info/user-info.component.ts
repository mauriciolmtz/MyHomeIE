import { Component, Input, OnInit } from '@angular/core';
import { IonAvatar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-user-info',
  templateUrl: './user-info.component.html',
  styleUrls: ['./user-info.component.scss'],
  imports: [
    IonAvatar
  ]
})
export class UserInfoComponent  implements OnInit {
  @Input('user') userInfo: any; // Input property to receive user data
  constructor() { }

  ngOnInit() {}

}
