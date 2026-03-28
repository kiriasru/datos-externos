import { Component } from '@angular/core';
import { TitleCasePipe, CommonModule } from '@angular/common';
import { IBerryFlavor } from './IBerryFlavor';
import { getBerryFlavor } from '../berryapi';

@Component({
  selector: 'berry-flavor',
  templateUrl: './berry-flavor.html',
  styleUrls: ['./berry-flavor.css'],
  standalone: true,
  imports: [CommonModule, TitleCasePipe]
})
export class BerryFlavorComponent {
  flavor: IBerryFlavor | null = null;
  error: string | null = null;
  loading = false;

  constructor() {
    this.getFlavor('spicy');
  }

  async getFlavor(name: string) {
    this.loading = true;
    try {
      this.flavor = await getBerryFlavor(name);
      this.error = null;
    } catch (err: any) {
      this.error = 'No se pudo cargar la información.';
      this.flavor = null;
    }
    this.loading = false;
  }
}
