import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../services/cart.service';

// providers: [CartService] → Angular creates a FRESH CartService instance
// only for THIS component. CartB gets its own separate instance.
@Component({
    standalone: true,
    selector: 'app-cart-a',
    templateUrl: './cart-a.html',
    styleUrl: './cart.css',
    imports: [CommonModule, FormsModule],
    providers: [CartService]   // ← Component-level DI
})
export class CartA {
    private cartService = inject(CartService);

    newItem = '';

    get items() { return this.cartService.getItems(); }
    get count() { return this.cartService.getCount(); }

    add() {
        if (this.newItem.trim()) {
            this.cartService.add(this.newItem.trim());
            this.newItem = '';
        }
    }

    remove(item: string) {
        this.cartService.remove(item);
    }

    clear() {
        this.cartService.clear();
    }
}
