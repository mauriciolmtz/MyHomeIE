import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-post-content',
  templateUrl: './post-content.component.html',
  styleUrls: ['./post-content.component.scss'],
  imports: [CommonModule]
})
export class PostContentComponent  implements OnInit {
  @Input('content') contentData: any;
  constructor() { }

  ngOnInit() {}

}
