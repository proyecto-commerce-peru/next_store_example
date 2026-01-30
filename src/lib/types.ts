export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface Order {
  id: string;
  product: string;
  quantity: number;
  status: OrderStatus;
}

export interface ApiResponse<T = undefined> {
  message: string;
  code: number;
  data?: T;
}
