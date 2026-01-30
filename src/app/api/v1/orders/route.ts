import {NextRequest, NextResponse} from 'next/server';
import {getAllOrders, createOrder} from '@/lib/store';
import {ApiResponse, Order} from '@/lib/types';

export async function GET() {
  const orders = getAllOrders();
  const response: ApiResponse<Order[]> = {
    message: 'Orders retrieved successfully',
    code: 200,
    data: orders,
  };
  return NextResponse.json(response);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const {product, quantity, status} = body;

  if (!product || typeof product !== 'string') {
    const response: ApiResponse = {
      message: 'Product is required and must be a string',
      code: 400,
    };
    return NextResponse.json(response, {status: 400});
  }

  if (!quantity || typeof quantity !== 'number' || quantity < 1) {
    const response: ApiResponse = {
      message: 'Quantity is required and must be a positive number',
      code: 400,
    };
    return NextResponse.json(response, {status: 400});
  }

  const order = createOrder(product, quantity, status);
  const response: ApiResponse<Order> = {
    message: 'Order created successfully',
    code: 201,
    data: order,
  };
  return NextResponse.json(response, {status: 201});
}
