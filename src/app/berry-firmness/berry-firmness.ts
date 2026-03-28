import { Component } from '@angular/core';
import { TitleCasePipe, CommonModule } from '@angular/common';
import { IBerryFirmness } from './IBerryFirmness';
import { getBerryFirmness } from '../berryapi';

@Component({
  selector: 'berry-firmness',
  templateUrl: './berry-firmness.html',
  styleUrls: ['./berry-firmness.css'],
  standalone: true,
  imports: [CommonModule, TitleCasePipe]
})
export class BerryFirmnessComponent {
  firmness: IBerryFirmness | null = null;
  error: string | null = null;
  loading = false;

  constructor() {
    this.getFirmness('very-soft');
  }

  async getFirmness(name: string) {
    this.loading = true;
    try {
      this.firmness = await getBerryFirmness(name);
      this.error = null;
    } catch (err: any) {
      this.error = 'No se pudo cargar la información.';
      this.firmness = null;
    }
    this.loading = false;
  }
}
