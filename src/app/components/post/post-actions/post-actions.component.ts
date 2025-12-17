import { Component, OnInit } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHeart } from '@fortawesome/free-regular-svg-icons';

@Component({
  selector: 'app-post-actions',
  templateUrl: './post-actions.component.html',
  styleUrls: ['./post-actions.component.scss'],
  imports: [
    FontAwesomeModule
  ]
})
export class PostActionsComponent  implements OnInit {

  heartIcon = faHeart;// FontAwesome heart icon
  constructor() { }

  ngOnInit() {}

}
