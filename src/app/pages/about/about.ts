import { Component, inject, signal, OnInit, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [SectionHeaderComponent],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private dataService = inject(PortfolioDataService);

  summary = this.dataService.professionalSummary;
  skills = this.dataService.skills;
  visibleCategories = signal<Set<number>>(new Set());

  private observer?: IntersectionObserver;

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.setupIntersectionObserver();
    }
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  private setupIntersectionObserver() {
    setTimeout(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const index = Number(entry.target.getAttribute('data-index'));
              this.visibleCategories.update((set) => {
                const newSet = new Set(set);
                newSet.add(index);
                return newSet;
              });
            }
          });
        },
        { threshold: 0.2 }
      );

      document.querySelectorAll('.skills__category').forEach((el) => {
        this.observer!.observe(el);
      });
    }, 100);
  }

  isCategoryVisible(index: number): boolean {
    return this.visibleCategories().has(index);
  }
}
