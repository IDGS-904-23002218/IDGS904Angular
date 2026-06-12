import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('IDGS904Angular');
  saludo = 'Hola Angular'

  pelicula = {
    titulo: 'Spider-Man',
    fechaLanzamiento: new Date(),
    precio: 123.55
  }

  duplicaNumero(valor:number):number{
    return valor*2
  }
}
