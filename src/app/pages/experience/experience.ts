import { Component, inject, signal, OnInit, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [SectionHeaderComponent],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class ExperienceComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private dataService = inject(PortfolioDataService);

  experiences = this.dataService.experiences;
  visibleItems = signal<Set<number>>(new Set());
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
              this.visibleItems.update((set) => {
                const newSet = new Set(set);
                newSet.add(index);
                return newSet;
              });
            }
          });
        },
        { threshold: 0.2 }
      );

      document.querySelectorAll('.timeline__item').forEach((el) => {
        this.observer!.observe(el);
      });
    }, 100);
  }

  isVisible(index: number): boolean {
    return this.visibleItems().has(index);
  }
}
