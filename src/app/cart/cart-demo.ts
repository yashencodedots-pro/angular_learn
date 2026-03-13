import { Component } from '@angular/core';
import { CartA } from './cart-a';
import { CartB } from './cart-b';

// This wrapper just places CartA and CartB side by side.
// Each has its OWN CartService — they are completely independent.
@Component({
    standalone: true,
    selector: 'app-cart-demo',
    templateUrl: './cart-demo.html',
    styleUrl: './cart-demo.css',
    imports: [CartA, CartB]
})
export class CartDemo {}
