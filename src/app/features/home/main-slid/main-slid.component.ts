import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Component } from '@angular/core';

@Component({
  selector: 'app-main-slid',
  imports: [CarouselModule],
  templateUrl: './main-slid.component.html',
  styleUrl: './main-slid.component.css',
})
export class MainSlidComponent {





  mainSliderCustomOption: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: true,
   autoplay : true , 
   autoplayTimeout : 3000,
   autoplayHoverPause:true,


    navSpeed: 700,
    navText: ['', ''],
    items : 1 ,

    nav: false
  }

}
