import {describe, it, expect, vi, beforeEach} from 'vitest';
import {render, screen, waitFor} from '@/lib/test-utils';
import OrdersPage from './page';

// Mock SWR
vi.mock('swr', () => ({
  default: vi.fn(),
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  usePathname: () => '/orders',
}));

import useSWR from 'swr';

const mockOrders = [
  {id: '1', product: 'Product A', quantity: 2, status: 'pending'},
  {id: '2', product: 'Product B', quantity: 5, status: 'shipped'},
  {id: '3', product: 'Product C', quantity: 1, status: 'delivered'},
];

describe('OrdersPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading state initially', () => {
    vi.mocked(useSWR).mockReturnValue({
      data: undefined,
      mutate: vi.fn(),
      isValidating: false,
      isLoading: true,
      error: undefined,
    });

    render(<OrdersPage />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders orders table when data is loaded', async () => {
    vi.mocked(useSWR).mockReturnValue({
      data: {data: mockOrders},
      mutate: vi.fn(),
      isValidating: false,
      isLoading: false,
      error: undefined,
    });

    render(<OrdersPage />);

    expect(screen.getByText('Orders')).toBeInTheDocument();
    expect(screen.getByText('Product A')).toBeInTheDocument();
    expect(screen.getByText('Product B')).toBeInTheDocument();
    expect(screen.getByText('Product C')).toBeInTheDocument();
  });

  it('renders table headers', () => {
    vi.mocked(useSWR).mockReturnValue({
      data: {data: mockOrders},
      mutate: vi.fn(),
      isValidating: false,
      isLoading: false,
      error: undefined,
    });

    render(<OrdersPage />);

    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('Product')).toBeInTheDocument();
    expect(screen.getByText('Quantity')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
    expect(screen.getByText('Actions')).toBeInTheDocument();
  });

  it('renders New Order button', () => {
    vi.mocked(useSWR).mockReturnValue({
      data: {data: mockOrders},
      mutate: vi.fn(),
      isValidating: false,
      isLoading: false,
      error: undefined,
    });

    render(<OrdersPage />);

    const newOrderButton = screen.getByRole('link', {name: /new order/i});
    expect(newOrderButton).toBeInTheDocument();
    expect(newOrderButton).toHaveAttribute('href', '/orders/create');
  });

  it('shows empty state when no orders', () => {
    vi.mocked(useSWR).mockReturnValue({
      data: {data: []},
      mutate: vi.fn(),
      isValidating: false,
      isLoading: false,
      error: undefined,
    });

    render(<OrdersPage />);

    expect(screen.getByText('No orders found.')).toBeInTheDocument();
  });

  it('renders View and Edit links for each order', () => {
    vi.mocked(useSWR).mockReturnValue({
      data: {data: mockOrders},
      mutate: vi.fn(),
      isValidating: false,
      isLoading: false,
      error: undefined,
    });

    render(<OrdersPage />);

    const viewLinks = screen.getAllByRole('link', {name: /view/i});
    const editLinks = screen.getAllByRole('link', {name: /edit/i});

    expect(viewLinks).toHaveLength(3);
    expect(editLinks).toHaveLength(3);

    expect(viewLinks[0]).toHaveAttribute('href', '/orders/1');
    expect(editLinks[0]).toHaveAttribute('href', '/orders/1/edit');
  });

  it('renders Delete button for each order', () => {
    vi.mocked(useSWR).mockReturnValue({
      data: {data: mockOrders},
      mutate: vi.fn(),
      isValidating: false,
      isLoading: false,
      error: undefined,
    });

    render(<OrdersPage />);

    const deleteButtons = screen.getAllByRole('button', {name: /delete/i});
    expect(deleteButtons).toHaveLength(3);
  });

  it('renders status badges with correct text', () => {
    vi.mocked(useSWR).mockReturnValue({
      data: {data: mockOrders},
      mutate: vi.fn(),
      isValidating: false,
      isLoading: false,
      error: undefined,
    });

    render(<OrdersPage />);

    expect(screen.getByText('pending')).toBeInTheDocument();
    expect(screen.getByText('shipped')).toBeInTheDocument();
    expect(screen.getByText('delivered')).toBeInTheDocument();
  });

  it('opens delete confirmation dialog when Delete is clicked', async () => {
    vi.mocked(useSWR).mockReturnValue({
      data: {data: mockOrders},
      mutate: vi.fn(),
      isValidating: false,
      isLoading: false,
      error: undefined,
    });

    const {user} = render(<OrdersPage />);

    const deleteButtons = screen.getAllByRole('button', {name: /delete/i});
    await user.click(deleteButtons[0]);

    await waitFor(() => {
      expect(screen.getByText('Delete Order')).toBeInTheDocument();
      expect(
        screen.getByText(/are you sure you want to delete this order/i),
      ).toBeInTheDocument();
    });
  });
});
