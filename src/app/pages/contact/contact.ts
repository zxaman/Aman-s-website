import { Component, inject } from '@angular/core';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [SectionHeaderComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {
  private dataService = inject(PortfolioDataService);
  contactInfo = this.dataService.contactInfo;
}
