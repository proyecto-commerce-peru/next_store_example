'use client';

import {useEffect, useState, use} from 'react';
import Link from 'next/link';
import {Order} from '@/lib/types';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {OrderStatusBadge} from '@/components/order-status-badge';

export default function ViewOrderPage({
  params,
}: {
  params: Promise<{id: string}>;
}) {
  const {id} = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchOrder() {
      const res = await fetch(`/api/v1/orders/${id}`);
      const json = await res.json();

      if (!res.ok) {
        setError(json.message);
      } else {
        setOrder(json.data);
      }
      setLoading(false);
    }

    fetchOrder();
  }, [id]);

  if (loading) return <div className='p-8'>Loading...</div>;

  if (error) {
    return (
      <div className='p-8 max-w-md mx-auto'>
        <Card>
          <CardContent className='pt-6'>
            <div className='bg-destructive/10 text-destructive p-3 rounded mb-4'>
              {error}
            </div>
            <Button variant='link' asChild className='px-0'>
              <Link href='/orders'>Back to Orders</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className='p-8 max-w-md mx-auto'>
      <Card>
        <CardHeader>
          <CardTitle>Order #{order.id}</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className='space-y-4'>
            <div>
              <dt className='font-medium text-muted-foreground'>Product</dt>
              <dd className='text-lg'>{order.product}</dd>
            </div>
            <div>
              <dt className='font-medium text-muted-foreground'>Quantity</dt>
              <dd className='text-lg'>{order.quantity}</dd>
            </div>
            <div>
              <dt className='font-medium text-muted-foreground'>Status</dt>
              <dd className='mt-1'>
                <OrderStatusBadge status={order.status} />
              </dd>
            </div>
          </dl>

          <div className='mt-6 flex gap-4'>
            <Button asChild>
              <Link href={`/orders/${order.id}/edit`}>Edit</Link>
            </Button>
            <Button variant='outline' asChild>
              <Link href='/orders'>Back to Orders</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
