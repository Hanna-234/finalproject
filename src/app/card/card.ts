import { Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Apiservice } from '../apiservice';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [RouterLink, CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card implements OnInit {
  products: any = [];
  selectedProduct: any = null;

  constructor(private api: Apiservice) { }

  ngOnInit() {
    this.api.getProduct().subscribe((res: any) => {
      this.products = res.products
    })
  }
}
