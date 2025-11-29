import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Purchase } from '../../shared/models/purchase.model'
import { PurchaseService } from '../../shared/services/purchase.service';

@Component({
  selector: 'app-purchase-details',
  templateUrl: './purchase-details.component.html',
  styleUrls: ['./purchase-details.component.scss']
})
export class PurchaseDetailsComponent {
  purchase?: Purchase;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private purchaseService: PurchaseService,

  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!isNaN(id)) {
      this.purchase = this.purchaseService.getPurchaseById(id);
    }
  }

  goBack() {
    this.router.navigate(['/portfolio']);
  }
}
