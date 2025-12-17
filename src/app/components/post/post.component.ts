import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PostHeaderComponent } from './post-header/post-header.component';
import { PostContentComponent } from './post-content/post-content.component';
import { PostActionsComponent } from './post-actions/post-actions.component';
import { PostInfoComponent } from "./post-info/post-info.component";



@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss'],
  imports: [
    PostHeaderComponent,
    PostContentComponent,
    PostActionsComponent,
    PostInfoComponent
],
})
export class PostComponent  implements OnInit {
  @Input('post') postData: any;

  constructor(private router: Router) { }

  ngOnInit() {}

  openDetails() { // Navigate to the details page with the post ID
    if (!this.postData || !this.postData.id) return;
    this.router.navigate(['/details', this.postData.id]);
  }

}
