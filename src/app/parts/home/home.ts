import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  // Primitive TypeScript Variables
  appTitle: string = 'FGE Application';
  description: string =
    'A simple Angular single-page application for APPDEV1 demonstrating components, TypeScript types, and interpolation.';

  version: number = 1;
  isActive: boolean = true;

  welcomeMessage: string =
    'Welcome! This Home component serves as the landing page and displays primitive TypeScript variables using Angular interpolation.';

}
