import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header/header';
import { HeroComponent } from './components/hero/hero';
import { FeatureStripComponent } from './components/feature-strip/feature-strip';
import { IndustriesComponent } from './components/industries/industries';
import { ProductsComponent } from './components/products/products';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    FeatureStripComponent,
    IndustriesComponent,
    ProductsComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('unicourt-clone');
}
