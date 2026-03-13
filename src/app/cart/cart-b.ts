import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../services/cart.service';

// providers: [CartService] → Angular creates ANOTHER fresh CartService instance
// completely separate from CartA's instance.
// Adding items here does NOT affect CartA — they are isolated.
@Component({
    standalone: true,
    selector: 'app-cart-b',
    templateUrl: './cart-b.html',
    styleUrl: './cart.css',
    imports: [CommonModule, FormsModule],
    providers: [CartService]   // ← Component-level DI (new instance)
})
export class CartB {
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
