import {NextRequest, NextResponse} from 'next/server';
import {getOrderById, updateOrder, deleteOrder} from '@/lib/store';
import {ApiResponse, Order} from '@/lib/types';

type RouteParams = {params: Promise<{id: string}>};

export async function GET(_request: NextRequest, {params}: RouteParams) {
  const {id} = await params;
  const order = getOrderById(id);

  if (!order) {
    const response: ApiResponse = {
      message: 'Order not found',
      code: 404,
    };
    return NextResponse.json(response, {status: 404});
  }

  const response: ApiResponse<Order> = {
    message: 'Order retrieved successfully',
    code: 200,
    data: order,
  };
  return NextResponse.json(response);
}

export async function PUT(request: NextRequest, {params}: RouteParams) {
  const {id} = await params;
  const body = await request.json();
  const {product, quantity, status} = body;

  const updates: Partial<Omit<Order, 'id'>> = {};
  if (product !== undefined) updates.product = product;
  if (quantity !== undefined) updates.quantity = quantity;
  if (status !== undefined) updates.status = status;

  const order = updateOrder(id, updates);

  if (!order) {
    const response: ApiResponse = {
      message: 'Order not found',
      code: 404,
    };
    return NextResponse.json(response, {status: 404});
  }

  const response: ApiResponse<Order> = {
    message: 'Order updated successfully',
    code: 200,
    data: order,
  };
  return NextResponse.json(response);
}

export async function DELETE(_request: NextRequest, {params}: RouteParams) {
  const {id} = await params;
  const deleted = deleteOrder(id);

  if (!deleted) {
    const response: ApiResponse = {
      message: 'Order not found',
      code: 404,
    };
    return NextResponse.json(response, {status: 404});
  }

  const response: ApiResponse = {
    message: 'Order deleted successfully',
    code: 200,
  };
  return NextResponse.json(response);
}
