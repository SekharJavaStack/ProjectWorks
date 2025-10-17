import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true, // ✅ important
  imports: [CommonModule], // ✅ to use *ngFor, *ngIf, etc.
  templateUrl: './gallery.html',
  styleUrls: ['./gallery.css']
})
export class GalleryComponent {

  images = [
    { url: 'assets/images/java1.png', title: 'Nature View' },
    { url: 'assets/images/java2.jpg', title: 'Waterfall' },
    { url: 'assets/images/java3.jpg', title: 'Beautiful Sunset' }
  ];

}
