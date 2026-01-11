import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class ProductsComponent {
  products = [
    { title: 'UniCourt DEEP', desc: 'Enterprise litigation data platform.' },
    { title: 'UniCourt DART', desc: 'Advanced analytics and tracking.' },
    { title: 'Integrations', desc: 'APIs powered by UniCourt.' },
  ];
}
