import {describe, it, expect, vi, beforeEach} from 'vitest';
import {render, screen, waitFor, act} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {Suspense} from 'react';
import EditOrderPage from './page';

const mockPush = vi.fn();

// Mock next/navigation
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  usePathname: () => '/orders/1/edit',
}));

const mockOrder = {
  id: '1',
  product: 'Test Product',
  quantity: 3,
  status: 'processing' as const,
};

describe('EditOrderPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
  });

  function renderPage(id = '1') {
    return render(
      <Suspense fallback={<div>Loading...</div>}>
        <EditOrderPage params={Promise.resolve({id})} />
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

  it('renders page title with order ID', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: mockOrder}),
    } as Response);

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      expect(screen.getByText('Edit Order #1')).toBeInTheDocument();
    });
  });

  it('renders page description', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: mockOrder}),
    } as Response);

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      expect(
        screen.getByText('Update the order details below.'),
      ).toBeInTheDocument();
    });
  });

  it('pre-fills product field with order data', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: mockOrder}),
    } as Response);

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      expect(screen.getByLabelText(/product/i)).toHaveValue('Test Product');
    });
  });

  it('pre-fills quantity field with order data', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: mockOrder}),
    } as Response);

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      expect(screen.getByLabelText(/quantity/i)).toHaveValue(3);
    });
  });

  it('renders Save Changes button', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: mockOrder}),
    } as Response);

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      expect(
        screen.getByRole('button', {name: /save changes/i}),
      ).toBeInTheDocument();
    });
  });

  it('renders Cancel link', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: mockOrder}),
    } as Response);

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      const cancelLink = screen.getByRole('link', {name: /cancel/i});
      expect(cancelLink).toBeInTheDocument();
      expect(cancelLink).toHaveAttribute('href', '/orders');
    });
  });

  it('shows error when order not found', async () => {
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

  it('allows editing product field', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: mockOrder}),
    } as Response);

    const user = userEvent.setup();

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      expect(screen.getByLabelText(/product/i)).toHaveValue('Test Product');
    });

    const productInput = screen.getByLabelText(/product/i);
    await user.clear(productInput);
    await user.type(productInput, 'Updated Product');

    expect(productInput).toHaveValue('Updated Product');
  });

  it('submits updated data and redirects', async () => {
    vi.mocked(global.fetch)
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({data: mockOrder}),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({data: {...mockOrder, product: 'Updated'}}),
      } as Response);

    const user = userEvent.setup();

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      expect(screen.getByLabelText(/product/i)).toHaveValue('Test Product');
    });

    const submitButton = screen.getByRole('button', {name: /save changes/i});
    await user.click(submitButton);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/v1/orders/1', {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          product: 'Test Product',
          quantity: 3,
          status: 'processing',
        }),
      });
    });

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/orders');
    });
  });

  it('shows error message on update failure', async () => {
    vi.mocked(global.fetch)
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({data: mockOrder}),
      } as Response)
      .mockResolvedValueOnce({
        ok: false,
        json: () => Promise.resolve({message: 'Update failed'}),
      } as Response);

    const user = userEvent.setup();

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      expect(screen.getByLabelText(/product/i)).toHaveValue('Test Product');
    });

    const submitButton = screen.getByRole('button', {name: /save changes/i});
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Update failed')).toBeInTheDocument();
    });
  });

  it('shows Saving... text while submitting', async () => {
    vi.mocked(global.fetch)
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({data: mockOrder}),
      } as Response)
      .mockImplementation(
        () =>
          new Promise((resolve) =>
            setTimeout(
              () =>
                resolve({
                  ok: true,
                  json: () => Promise.resolve({data: mockOrder}),
                } as Response),
              100,
            ),
          ),
      );

    const user = userEvent.setup();

    await act(async () => {
      renderPage();
    });

    await waitFor(() => {
      expect(screen.getByLabelText(/product/i)).toHaveValue('Test Product');
    });

    const submitButton = screen.getByRole('button', {name: /save changes/i});
    await user.click(submitButton);

    expect(screen.getByText('Saving...')).toBeInTheDocument();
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
