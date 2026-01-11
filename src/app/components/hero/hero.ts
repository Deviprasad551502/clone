import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class HeroComponent {
  pills = [
    'Law Firms',
    'Dockets',
    'Documents',
    'Parties',
    'Attorneys',
    'Judges',
    'Analytics',
  ];
}
