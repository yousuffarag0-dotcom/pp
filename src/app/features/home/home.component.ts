import { Component } from '@angular/core';
import { PopularProdulctsComponent } from "./popular-produlcts/popular-produlcts.component";
import { MainSlidComponent } from "./main-slid/main-slid.component";
import { PopularCategoriesComponent } from "./popular-categories/popular-categories.component";

@Component({
  selector: 'app-home',
  imports: [PopularProdulctsComponent, MainSlidComponent, PopularCategoriesComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {



}
