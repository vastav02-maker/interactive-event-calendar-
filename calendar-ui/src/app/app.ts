import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'app-root',
  standalone: true,
 imports: [CommonModule, MatButtonModule, MatGridListModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {

}