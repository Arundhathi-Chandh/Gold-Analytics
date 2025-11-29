export interface Purchase {
  id: number;
  date: string;       // e.g., '2025-07-25'
  time?: string;       // e.g., '14:30'
  carat: '18K' | '22K' | '24K';
  grams: number;
  pricePerGram: number;
  totalPrice: number;
}
