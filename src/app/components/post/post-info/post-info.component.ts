import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-info',
  templateUrl: './post-info.component.html',
  styleUrls: ['./post-info.component.scss'],
  imports: [CommonModule]  
})
export class PostInfoComponent  implements OnInit {
  @Input('info') infoData: any; // Input property to receive post info data
  constructor() { }

  ngOnInit() {}

}
