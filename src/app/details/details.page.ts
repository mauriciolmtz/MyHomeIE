import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonNav, IonButtons, IonBackButton, IonLabel, IonItem, IonList, IonButton } from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';
import { Posts } from '../service/posts/posts';
import { PostHeaderComponent } from "../components/post/post-header/post-header.component";
import { PostContentComponent } from "../components/post/post-content/post-content.component";
import { PostActionsComponent } from "../components/post/post-actions/post-actions.component";
import { PostInfoComponent } from "../components/post/post-info/post-info.component";
import { PostComponent } from "../components/post/post.component";
import { PostFullInfoComponent } from "../components/post/post-full-info/post-full-info.component";

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, PostContentComponent, PostActionsComponent, PostInfoComponent, PostHeaderComponent, IonButtons, IonBackButton, IonLabel, IonItem, IonList, IonButton]
})
export class DetailsPage implements OnInit {
  
  data: any = {};
  // Fetch post details based on ID from route parameters
  constructor(private route: ActivatedRoute, private posts: Posts) {
    let _this = this;
    this.route.params.subscribe(params => {
      const id = params['id'];
      console.log('Post ID:', id);
      const post = _this.posts.getPostById(id);
      console.log('Post Data:', post);
      _this.data = post;
    });

  }

  ngOnInit() {

  }

}


