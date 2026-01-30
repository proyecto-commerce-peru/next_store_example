import {Badge} from '@/components/ui/badge';
import {cn} from '@/lib/utils';
import {OrderStatus} from '@/lib/types';

const statusStyles: Record<OrderStatus, string> = {
  pending: 'bg-gray-100 text-gray-800 hover:bg-gray-100',
  processing: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100',
  shipped: 'bg-blue-100 text-blue-800 hover:bg-blue-100',
  delivered: 'bg-green-100 text-green-800 hover:bg-green-100',
  cancelled: 'bg-red-100 text-red-800 hover:bg-red-100',
};

interface OrderStatusBadgeProps {
  status: OrderStatus;
  className?: string;
}

export function OrderStatusBadge({status, className}: OrderStatusBadgeProps) {
  return (
    <Badge variant='outline' className={cn(statusStyles[status], className)}>
      {status}
    </Badge>
  );
}
