'use client';

import {useState, useTransition} from 'react';
import Link from 'next/link';
import useSWR from 'swr';
import {Order} from '@/lib/types';
import {Button} from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {OrderStatusBadge} from '@/components/order-status-badge';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function OrdersPage() {
  const {data, mutate} = useSWR('/api/v1/orders', fetcher);
  const [isPending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const orders: Order[] = data?.data || [];
  const loading = !data;

  async function handleDelete(id: string) {
    setDeletingId(id);
    const res = await fetch(`/api/v1/orders/${id}`, {method: 'DELETE'});
    if (res.ok) {
      startTransition(() => {
        mutate();
      });
    }
    setDeletingId(null);
  }

  if (loading) return <div className='p-8'>Loading...</div>;

  return (
    <div className='p-8 max-w-4xl mx-auto'>
      <div className='flex justify-between items-center mb-6'>
        <h1 className='text-2xl font-bold'>Orders</h1>
        <Button asChild>
          <Link href='/orders/create'>New Order</Link>
        </Button>
      </div>

      {orders.length === 0 ? (
        <p className='text-muted-foreground'>No orders found.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>{order.id}</TableCell>
                <TableCell>{order.product}</TableCell>
                <TableCell>{order.quantity}</TableCell>
                <TableCell>
                  <OrderStatusBadge status={order.status} />
                </TableCell>
                <TableCell className='space-x-2'>
                  <Button variant='link' asChild className='px-0'>
                    <Link href={`/orders/${order.id}`}>View</Link>
                  </Button>
                  <Button variant='link' asChild className='px-0'>
                    <Link href={`/orders/${order.id}/edit`}>Edit</Link>
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant='link'
                        className='px-0 text-destructive'
                        disabled={deletingId === order.id || isPending}
                      >
                        {deletingId === order.id ? 'Deleting...' : 'Delete'}
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Order</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete this order? This
                          action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          variant='destructive'
                          onClick={() => handleDelete(order.id)}
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
