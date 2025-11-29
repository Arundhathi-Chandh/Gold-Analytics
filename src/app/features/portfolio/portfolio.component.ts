import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import * as Highcharts from 'highcharts';
import { HttpClient } from '@angular/common/http';
import { Purchase } from '../../shared/models/purchase.model';
import { PurchaseService } from '../../shared/services/purchase.service';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss']
})
export class PortfolioComponent implements OnInit {
  Highcharts: typeof Highcharts = Highcharts;
  chartOptions: Highcharts.Options = {};
  purchases: Purchase[] = [];
  newPurchase: Partial<Purchase> = {};

  constructor(private router: Router, private purchaseService: PurchaseService) { }

  ngOnInit(): void {

    this.purchaseService.purchases$.subscribe(data => {
      this.purchases = data;
      this.updateChart();
    });
    // this.updateChart();

  }

  addPurchase() {
    const total = (this.newPurchase.grams || 0) * (this.newPurchase.pricePerGram || 0);

    const newItem: Purchase = {
      id: Date.now(),
      date: this.newPurchase.date || '',
      grams: this.newPurchase.grams || 0,
      pricePerGram: this.newPurchase.pricePerGram || 0,
      carat: this.newPurchase.carat as '18K' | '22K' | '24K',
      totalPrice: total
    };

    this.purchaseService.addPurchase(newItem);
    this.newPurchase = {};
  }


  viewDetails(purchase: Purchase) {
    this.router.navigate(['/purchase', purchase.id]);
  }

  updateChart() {
    const groupedByCarat: { [key: string]: number } = {};

    for (let p of this.purchases) {
      if (!groupedByCarat[p.carat]) groupedByCarat[p.carat] = 0;
      groupedByCarat[p.carat] += p.grams;
    }

    const chartData = Object.entries(groupedByCarat).map(([carat, grams]) => ({
      name: carat,
      y: grams
    }));

    this.chartOptions = {
      chart: { type: 'pie' },
      title: { text: 'Gold Holdings by Carat' },
      tooltip: { pointFormat: '<b>{point.y} grams</b>' },
      series: [{
        type: 'pie',
        name: 'Gold Held',
        data: chartData,
        colors: Highcharts.getOptions().colors
      }],
      credits: { enabled: false }
    };
  }

}
