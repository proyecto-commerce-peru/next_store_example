import {describe, it, expect} from 'vitest';
import {render, screen} from '@/lib/test-utils';
import {OrderStatusBadge} from './order-status-badge';

describe('OrderStatusBadge', () => {
  it('renders pending status', () => {
    render(<OrderStatusBadge status='pending' />);
    expect(screen.getByText('pending')).toBeInTheDocument();
  });

  it('renders processing status', () => {
    render(<OrderStatusBadge status='processing' />);
    expect(screen.getByText('processing')).toBeInTheDocument();
  });

  it('renders shipped status', () => {
    render(<OrderStatusBadge status='shipped' />);
    expect(screen.getByText('shipped')).toBeInTheDocument();
  });

  it('renders delivered status', () => {
    render(<OrderStatusBadge status='delivered' />);
    expect(screen.getByText('delivered')).toBeInTheDocument();
  });

  it('renders cancelled status', () => {
    render(<OrderStatusBadge status='cancelled' />);
    expect(screen.getByText('cancelled')).toBeInTheDocument();
  });

  it('applies pending status styles', () => {
    render(<OrderStatusBadge status='pending' />);
    const badge = screen.getByText('pending');
    expect(badge).toHaveClass('bg-gray-100');
    expect(badge).toHaveClass('text-gray-800');
  });

  it('applies processing status styles', () => {
    render(<OrderStatusBadge status='processing' />);
    const badge = screen.getByText('processing');
    expect(badge).toHaveClass('bg-yellow-100');
    expect(badge).toHaveClass('text-yellow-800');
  });

  it('applies shipped status styles', () => {
    render(<OrderStatusBadge status='shipped' />);
    const badge = screen.getByText('shipped');
    expect(badge).toHaveClass('bg-blue-100');
    expect(badge).toHaveClass('text-blue-800');
  });

  it('applies delivered status styles', () => {
    render(<OrderStatusBadge status='delivered' />);
    const badge = screen.getByText('delivered');
    expect(badge).toHaveClass('bg-green-100');
    expect(badge).toHaveClass('text-green-800');
  });

  it('applies cancelled status styles', () => {
    render(<OrderStatusBadge status='cancelled' />);
    const badge = screen.getByText('cancelled');
    expect(badge).toHaveClass('bg-red-100');
    expect(badge).toHaveClass('text-red-800');
  });

  it('accepts custom className', () => {
    render(<OrderStatusBadge status='pending' className='custom-class' />);
    const badge = screen.getByText('pending');
    expect(badge).toHaveClass('custom-class');
  });
});
