import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-industries',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './industries.html',
  styleUrl: './industries.css',
})
export class IndustriesComponent {
  lawFirmCards = [
    'Docket Research',
    'Litigation Strategy',
    'Docket Tracking',
    'Experience Management',
  ];

  insuranceCards = [
    'Litigation Risk and Strategy',
    'Attorney and Law Firm Master Data Management',
  ];
}
