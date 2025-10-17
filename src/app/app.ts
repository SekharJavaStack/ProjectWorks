import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GalleryComponent } from './gallery/gallery';

@Component({
  selector: 'app-root',
  standalone: true, // ✅ use standalone component
  imports: [RouterOutlet, GalleryComponent], // ✅ import child component
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent { }
