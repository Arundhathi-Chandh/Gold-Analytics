import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Purchase } from '../models/purchase.model';

@Injectable({
  providedIn: 'root'
})
export class PurchaseService {
  private _purchases = new BehaviorSubject<Purchase[]>([]);
  purchases$ = this._purchases.asObservable();

  get currentPurchases(): Purchase[] {
    return this._purchases.getValue();
  }

  setPurchases(purchases: Purchase[]) {
    this._purchases.next(purchases);
  }

  addPurchase(purchase: Purchase) {
    const updated = [...this.currentPurchases, purchase];
    this._purchases.next(updated);
  }

  getPurchaseById(id: number): Purchase | undefined {
    return this.currentPurchases.find(p => p.id === id);
  }
}
