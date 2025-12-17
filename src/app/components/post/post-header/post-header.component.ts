import { Component, Input, OnInit } from '@angular/core';
import { UserInfoComponent } from '../../user-info/user-info.component';

@Component({
  selector: 'app-post-header',
  templateUrl: './post-header.component.html',
  styleUrls: ['./post-header.component.scss'],
  imports: [
    UserInfoComponent
  ]
})
export class PostHeaderComponent  implements OnInit {
  @Input('user') postUser: any; // Input property to receive user data
  constructor() { }

  ngOnInit() {}

}
