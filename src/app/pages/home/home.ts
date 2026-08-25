import { Component, inject, OnInit, OnDestroy, signal, PLATFORM_ID } from '@angular/core';
import { RouterLink } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private dataService = inject(PortfolioDataService);

  roles = this.dataService.roles;
  currentRole = signal('');
  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private typingTimeout: any;

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.typeEffect();
    }
  }

  ngOnDestroy() {
    clearTimeout(this.typingTimeout);
  }

  private typeEffect() {
    const currentFullRole = this.roles()[this.roleIndex];

    if (this.isDeleting) {
      this.currentRole.set(currentFullRole.substring(0, this.charIndex - 1));
      this.charIndex--;
    } else {
      this.currentRole.set(currentFullRole.substring(0, this.charIndex + 1));
      this.charIndex++;
    }

    let typeSpeed = this.isDeleting ? 50 : 100;

    if (!this.isDeleting && this.charIndex === currentFullRole.length) {
      typeSpeed = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.roleIndex = (this.roleIndex + 1) % this.roles().length;
      typeSpeed = 500;
    }

    this.typingTimeout = setTimeout(() => this.typeEffect(), typeSpeed);
  }
}
