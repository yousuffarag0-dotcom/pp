import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductRresponse } from '../../models/products/product.interface';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private readonly httpClient  = inject(HttpClient); 
  getAllproducts(): Observable<ProductRresponse>{
    return this.httpClient.get<ProductRresponse>(environment.base_url + 'products')
  }

  
}
