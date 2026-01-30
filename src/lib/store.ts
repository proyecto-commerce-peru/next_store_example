import {Order, OrderStatus} from './types';

const orders: Order[] = [
  {id: '1', product: 'Laptop', quantity: 2, status: 'pending'},
  {id: '2', product: 'Mouse', quantity: 5, status: 'processing'},
  {id: '3', product: 'Keyboard', quantity: 3, status: 'shipped'},
];

let nextId = 4;

export function getAllOrders(): Order[] {
  return [...orders];
}

export function getOrderById(id: string): Order | undefined {
  return orders.find((order) => order.id === id);
}

export function createOrder(
  product: string,
  quantity: number,
  status: OrderStatus = 'pending',
): Order {
  const order: Order = {
    id: String(nextId++),
    product,
    quantity,
    status,
  };
  orders.push(order);
  return order;
}

export function updateOrder(
  id: string,
  updates: Partial<Omit<Order, 'id'>>,
): Order | undefined {
  const index = orders.findIndex((order) => order.id === id);
  if (index === -1) return undefined;

  orders[index] = {...orders[index], ...updates};
  return orders[index];
}

export function deleteOrder(id: string): boolean {
  const index = orders.findIndex((order) => order.id === id);
  if (index === -1) return false;

  orders.splice(index, 1);
  return true;
}
