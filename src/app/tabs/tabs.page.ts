import { Component, EnvironmentInjector, inject } from '@angular/core';
import { IonTabs, IonTabBar, IonTabButton} from '@ionic/angular/standalone';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import { faHome, faUser, faHeart} from '@fortawesome/free-regular-svg-icons';
import {faHome as faHomeSolid, faUser as faUserSolid, faHeart as faHeartsolid} from '@fortawesome/free-solid-svg-icons';


@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  imports: [IonTabs, IonTabBar, IonTabButton, FontAwesomeModule],
})
export class TabsPage { // TabsPage component for managing tab navigation
  homeIcon = faHome;
  heartIcon = faHeart;
  userIcon = faUser;
  homeIconSolid = faHomeSolid;
  heartIconSolid = faHeartsolid
  userIconSolid = faUserSolid;
  public environmentInjector = inject(EnvironmentInjector);

  constructor() {
    
  }
}
