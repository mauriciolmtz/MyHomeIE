import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons } from '@ionic/angular/standalone';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHeart} from '@fortawesome/free-regular-svg-icons';
import { PostComponent } from '../components/post/post.component';
import { CommonModule } from '@angular/common';
import { Posts } from '../service/posts/posts';


@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, FontAwesomeModule, PostComponent, CommonModule],
})
export class Tab1Page implements OnInit {
  heartIcon = faHeart;

  data: any = [];
  constructor(private posts: Posts) {}
  ngOnInit() {
    // get all posts from posts service
    this.data = this.posts.getallPosts();
  }
}
