'use client';

import {useEffect, useState, use} from 'react';
import {useRouter} from 'next/navigation';
import Link from 'next/link';
import {Order, OrderStatus} from '@/lib/types';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const statuses: OrderStatus[] = [
  'pending',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
];

export default function EditOrderPage({
  params,
}: {
  params: Promise<{id: string}>;
}) {
  const {id} = use(params);
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState<OrderStatus>('pending');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchOrder() {
      const res = await fetch(`/api/v1/orders/${id}`);
      const json = await res.json();

      if (!res.ok) {
        setError(json.message);
      } else {
        setOrder(json.data);
        setProduct(json.data.product);
        setQuantity(json.data.quantity);
        setStatus(json.data.status);
      }
      setLoading(false);
    }

    fetchOrder();
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const res = await fetch(`/api/v1/orders/${id}`, {
      method: 'PUT',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({product, quantity, status}),
    });

    const json = await res.json();

    if (!res.ok) {
      setError(json.message);
      setSubmitting(false);
      return;
    }

    router.push('/orders');
  }

  if (loading) return <div className='p-8'>Loading...</div>;

  if (error && !order) {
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

  return (
    <div className='p-8 max-w-md mx-auto'>
      <Card>
        <CardHeader>
          <CardTitle>Edit Order #{id}</CardTitle>
          <CardDescription>Update the order details below.</CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <div className='bg-destructive/10 text-destructive p-3 rounded mb-4'>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='space-y-2'>
              <Label htmlFor='product'>Product</Label>
              <Input
                type='text'
                id='product'
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                required
                placeholder='Enter product name'
              />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='quantity'>Quantity</Label>
              <Input
                type='number'
                id='quantity'
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                min={1}
                required
              />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='status'>Status</Label>
              <Select
                value={status}
                onValueChange={(value) => setStatus(value as OrderStatus)}
              >
                <SelectTrigger className='w-full'>
                  <SelectValue placeholder='Select a status' />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className='flex gap-4 pt-4'>
              <Button type='submit' disabled={submitting}>
                {submitting ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button variant='outline' asChild>
                <Link href='/orders'>Cancel</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
