import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {}

export class ToursSectionComponent {
  onCardClick(tourType: string): void {
    console.log(`[v0] Card clicked: ${tourType}`);

    // Aquí puedes agregar la lógica para manejar el clic
    // Por ejemplo: navegar a una página de detalles, abrir un modal, etc.
    switch (tourType) {
      case 'medellin':
        console.log('[v0] Navigating to Medellín tour details');
        break;
      case 'comuna13':
        console.log('[v0] Navigating to Comuna 13 tour details');
        break;
      case 'constelaciones':
        console.log('[v0] Navigating to Constelaciones tour details');
        break;
      case 'guatape':
        console.log('[v0] Navigating to Guatapé tour details');
        break;
      case 'casa-flores':
        console.log('[v0] Navigating to Casa de las Flores tour details');
        break;
      case 'pablo-escobar':
        console.log('[v0] Navigating to Pablo Escobar tour details');
        break;
    }
  }
}
