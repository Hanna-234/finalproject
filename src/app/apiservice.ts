import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  constructor(private http: HttpClient) { }
  getProduct() {
    return this.http.get("https://dummyjson.com/products?limit=0")
  }
  getsingleProducts(id: string) {
    console.log('ApiService: Requesting single product with ID:', id);
    return this.http.get(`https://dummyjson.com/products/${id}`);
  }


}
