import { Injectable } from '@angular/core';

// NOTE: No providedIn: 'root' here!
// This service has NO global registration on purpose.
// It will only exist when a component explicitly lists it in providers: []
// Each component that does so gets its OWN fresh instance.
@Injectable()
export class CartService {

    private items: string[] = [];

    add(item: string) {
        this.items.push(item);
    }

    remove(item: string) {
        const index = this.items.indexOf(item);
        if (index !== -1) this.items.splice(index, 1);
    }

    getItems(): string[] {
        return this.items;
    }

    getCount(): number {
        return this.items.length;
    }

    clear() {
        this.items = [];
    }
}
