import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-post-full-info',
  templateUrl: './post-full-info.component.html',
  styleUrls: ['./post-full-info.component.scss'],
  imports: [CommonModule]
})
export class PostFullInfoComponent  implements OnInit {
  @Input('fullInfo') fullInfoData: any;
  constructor() { }

  ngOnInit() {}

}
