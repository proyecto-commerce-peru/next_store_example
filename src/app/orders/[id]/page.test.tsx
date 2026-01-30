import {describe, it, expect, vi, beforeEach} from 'vitest';
import {render, screen, waitFor, act} from '@testing-library/react';
import {Suspense} from 'react';
import ViewOrderPage from './page';

// Mock next/navigation
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  usePathname: () => '/orders/1',
}));

const mockOrder = {
  id: '1',
  product: 'Test Product',
  quantity: 3,
  status: 'shipped' as const,
};

describe('ViewOrderPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
  });

  function renderPage(id = '1') {
    return render(
      <Suspense fallback={<div>Loading...</div>}>
        <ViewOrderPage params={Promise.resolve({id})} />
      </Suspense>,
    );
  }

  it('shows loading state initially', async () => {
    vi.mocked(global.fetch).mockImplementation(
      () => new Promise(() => {}), // Never resolves to keep loading state
    );

    await act(async () => {
      renderPage();
    });

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders order details when loaded', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: mockOrder}),
    } as Response);

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      expect(screen.getByText('Order #1')).toBeInTheDocument();
    });

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('shipped')).toBeInTheDocument();
  });

  it('renders Product label', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: mockOrder}),
    } as Response);

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      expect(screen.getByText('Product')).toBeInTheDocument();
    });
  });

  it('renders Quantity label', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: mockOrder}),
    } as Response);

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      expect(screen.getByText('Quantity')).toBeInTheDocument();
    });
  });

  it('renders Status label', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: mockOrder}),
    } as Response);

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      expect(screen.getByText('Status')).toBeInTheDocument();
    });
  });

  it('renders Edit button with correct link', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: mockOrder}),
    } as Response);

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      const editLink = screen.getByRole('link', {name: /edit/i});
      expect(editLink).toBeInTheDocument();
      expect(editLink).toHaveAttribute('href', '/orders/1/edit');
    });
  });

  it('renders Back to Orders button', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: mockOrder}),
    } as Response);

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      const backLink = screen.getByRole('link', {name: /back to orders/i});
      expect(backLink).toBeInTheDocument();
      expect(backLink).toHaveAttribute('href', '/orders');
    });
  });

  it('shows error message when order not found', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: false,
      json: () => Promise.resolve({message: 'Order not found'}),
    } as Response);

    await act(async () => {
      renderPage('999');
    });

    await waitFor(() => {
      expect(screen.getByText('Order not found')).toBeInTheDocument();
    });
  });

  it('shows Back to Orders link in error state', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: false,
      json: () => Promise.resolve({message: 'Order not found'}),
    } as Response);

    await act(async () => {
      renderPage('999');
    });

    await waitFor(() => {
      const backLink = screen.getByRole('link', {name: /back to orders/i});
      expect(backLink).toBeInTheDocument();
      expect(backLink).toHaveAttribute('href', '/orders');
    });
  });

  it('fetches order with correct ID', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: mockOrder}),
    } as Response);

    await act(async () => {
      renderPage('123');
    });

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/v1/orders/123');
    });
  });
});
