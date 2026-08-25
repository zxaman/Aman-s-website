import { Component, inject, signal, OnInit, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [SectionHeaderComponent],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class ProjectsComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private dataService = inject(PortfolioDataService);

  projects = this.dataService.projects;
  visibleCards = signal<Set<number>>(new Set());
  private observer?: IntersectionObserver;

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.setupObserver();
    }
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  private setupObserver() {
    setTimeout(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const index = Number(entry.target.getAttribute('data-index'));
              this.visibleCards.update((set) => {
                const newSet = new Set(set);
                newSet.add(index);
                return newSet;
              });
            }
          });
        },
        { threshold: 0.15 }
      );

      document.querySelectorAll('.project-card').forEach((el) => {
        this.observer!.observe(el);
      });
    }, 100);
  }

  isVisible(index: number): boolean {
    return this.visibleCards().has(index);
  }

  getLinkIcon(linkType: string): string {
    switch (linkType) {
      case 'playstore': return '📱';
      case 'github': return '💻';
      case 'website': return '🌐';
      default: return '🔗';
    }
  }

  getLinkLabel(linkType: string): string {
    switch (linkType) {
      case 'playstore': return 'Play Store';
      case 'github': return 'GitHub';
      case 'website': return 'Visit Site';
      default: return 'View';
    }
  }
}
