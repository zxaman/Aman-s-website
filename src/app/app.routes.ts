import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then((m) => m.HomeComponent),
    data: { animation: 'Home' },
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about').then((m) => m.AboutComponent),
    data: { animation: 'About' },
  },
  {
    path: 'experience',
    loadComponent: () =>
      import('./pages/experience/experience').then(
        (m) => m.ExperienceComponent
      ),
    data: { animation: 'Experience' },
  },
  {
    path: 'projects',
    loadComponent: () =>
      import('./pages/projects/projects').then((m) => m.ProjectsComponent),
    data: { animation: 'Projects' },
  },
  {
    path: 'certifications',
    loadComponent: () =>
      import('./pages/certifications/certifications').then(
        (m) => m.CertificationsComponent
      ),
    data: { animation: 'Certifications' },
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact').then((m) => m.ContactComponent),
    data: { animation: 'Contact' },
  },
  {
    path: '**',
    redirectTo: '',
  },
];
