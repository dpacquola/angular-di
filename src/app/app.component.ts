import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './core/navbar.component';

@Component({
    selector: 'app-root',
    imports: [
        NavbarComponent,
        RouterOutlet
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
    template: `
    <app-navbar />

    <div class="max-w-screen-md mx-auto">
      <router-outlet />
    </div>
  `
})
export class AppComponent {

}
