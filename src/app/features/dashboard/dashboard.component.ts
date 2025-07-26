import { Component, OnInit } from '@angular/core';
import * as Highcharts from 'highcharts';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  Highcharts: typeof Highcharts = Highcharts;
  chartOptions: Highcharts.Options = {};
  latestPrice = 0;
  priceChange = 0;
  isTrendUp = true;
  updateFlag: boolean = false;

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.http.get<any>('assets/data/gold-data.json').subscribe({
      next: (data: { months: any; prices: any; }) => {
        const months = data.months;
        const prices = data.prices;

        this.latestPrice = prices[prices.length - 1];
        this.priceChange = prices[prices.length - 1] - prices[prices.length - 2];
        this.isTrendUp = prices[0] < prices[prices.length - 1];
        this.chartOptions = {
          chart: {
            backgroundColor: '#ffffff',
            style: {
              fontFamily: 'Segoe UI, Roboto, sans-serif'
            }
          },
          title: {
            text: 'Gold Price Trend - Last 6 Months',
            style: {
              color: '#333',
              fontWeight: 'bold',
              fontSize: '20px'
            }
          },
          xAxis: {
            categories: months,
            title: {
              text: 'Month',
              style: {
                color: '#555',
                fontWeight: 'bold'
              }
            },
            gridLineColor: '#f0f0f0',
            labels: {
              style: {
                color: '#555'
              }
            }
          },
          yAxis: {
            title: {
              text: 'Price (INR per gram)',
              style: {
                color: '#555',
                fontWeight: 'bold'
              }
            },
            gridLineColor: '#f0f0f0',
            labels: {
              style: {
                color: '#555'
              }
            }
          },
          tooltip: {
            valuePrefix: '₹',
            backgroundColor: '#ffffff',
            borderColor: '#ffd700',
            style: {
              color: '#333',
              fontWeight: 'bold'
            }
          },
          series: [{
            type: 'line',
            name: 'Gold Price',
            data: prices,
            color: {
              linearGradient: { x1: 0, y1: 0, x2: 1, y2: 0 },
              stops: [
                [0, '#ffdf00'],  // light gold
                [1, '#b8860b']   // rich gold
              ]
            },
            marker: {
              radius: 4,
              lineWidth: 2,
              lineColor: '#b8860b',
              fillColor: '#fff8dc'
            }
          }],
          credits: {
            enabled: false
          },
          accessibility: {
            enabled: false
          },
          legend: {
            itemStyle: {
              color: '#555',
              fontWeight: 'normal'
            }
          },
          responsive: {
            rules: [{
              condition: {
                maxWidth: 600
              },
              chartOptions: {
                legend: {
                  layout: 'horizontal',
                  align: 'center',
                  verticalAlign: 'bottom'
                }
              }
            }]
          }
        };

      }
    }
    );
  }
}

