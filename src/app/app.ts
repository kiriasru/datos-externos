import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { BerryFirmnessComponent } from './berry-firmness/berry-firmness';
import { BerryFlavorComponent } from './berry-flavor/berry-flavor';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, BerryFirmnessComponent, BerryFlavorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
