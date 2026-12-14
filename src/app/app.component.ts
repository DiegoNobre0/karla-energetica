import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'app-ws-psi';

  constructor(private router: Router) {}

  get isLinksPage(): boolean {
    return this.router.url.split('?')[0].split('#')[0] === '/links';
  }
}
