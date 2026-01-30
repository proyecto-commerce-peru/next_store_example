import {describe, it, expect, vi, beforeEach} from 'vitest';
import {render, screen, waitFor} from '@/lib/test-utils';
import NewOrderPage from './page';

const mockPush = vi.fn();

// Mock next/navigation
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  usePathname: () => '/orders/create',
}));

describe('NewOrderPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
  });

  it('renders the page title', () => {
    render(<NewOrderPage />);
    expect(screen.getByText('New Order')).toBeInTheDocument();
  });

  it('renders the page description', () => {
    render(<NewOrderPage />);
    expect(
      screen.getByText('Create a new order by filling out the form below.'),
    ).toBeInTheDocument();
  });

  it('renders product input field', () => {
    render(<NewOrderPage />);
    expect(screen.getByLabelText(/product/i)).toBeInTheDocument();
  });

  it('renders quantity input field', () => {
    render(<NewOrderPage />);
    expect(screen.getByLabelText(/quantity/i)).toBeInTheDocument();
  });

  it('renders status label', () => {
    render(<NewOrderPage />);
    expect(screen.getByText('Status')).toBeInTheDocument();
  });

  it('renders Create Order button', () => {
    render(<NewOrderPage />);
    expect(
      screen.getByRole('button', {name: /create order/i}),
    ).toBeInTheDocument();
  });

  it('renders Cancel link', () => {
    render(<NewOrderPage />);
    const cancelLink = screen.getByRole('link', {name: /cancel/i});
    expect(cancelLink).toBeInTheDocument();
    expect(cancelLink).toHaveAttribute('href', '/orders');
  });

  it('allows typing in product field', async () => {
    const {user} = render(<NewOrderPage />);

    const productInput = screen.getByLabelText(/product/i);
    await user.type(productInput, 'Test Product');

    expect(productInput).toHaveValue('Test Product');
  });

  it('allows changing quantity', async () => {
    const {user} = render(<NewOrderPage />);

    const quantityInput = screen.getByLabelText(/quantity/i);
    await user.clear(quantityInput);
    await user.type(quantityInput, '5');

    expect(quantityInput).toHaveValue(5);
  });

  it('submits form successfully and redirects', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({data: {id: '1'}}),
    } as Response);

    const {user} = render(<NewOrderPage />);

    const productInput = screen.getByLabelText(/product/i);
    await user.type(productInput, 'Test Product');

    const submitButton = screen.getByRole('button', {name: /create order/i});
    await user.click(submitButton);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/v1/orders', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          product: 'Test Product',
          quantity: 1,
          status: 'pending',
        }),
      });
    });

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/orders');
    });
  });

  it('shows error message on submission failure', async () => {
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: false,
      json: () => Promise.resolve({message: 'Product is required'}),
    } as Response);

    const {user} = render(<NewOrderPage />);

    // Fill required field to allow form submission
    const productInput = screen.getByLabelText(/product/i);
    await user.type(productInput, 'Test');

    const submitButton = screen.getByRole('button', {name: /create order/i});
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Product is required')).toBeInTheDocument();
    });
  });

  it('shows Creating... text while submitting', async () => {
    vi.mocked(global.fetch).mockImplementation(
      () =>
        new Promise((resolve) =>
          setTimeout(
            () =>
              resolve({
                ok: true,
                json: () => Promise.resolve({data: {id: '1'}}),
              } as Response),
            100,
          ),
        ),
    );

    const {user} = render(<NewOrderPage />);

    const productInput = screen.getByLabelText(/product/i);
    await user.type(productInput, 'Test');

    const submitButton = screen.getByRole('button', {name: /create order/i});
    await user.click(submitButton);

    expect(screen.getByText('Creating...')).toBeInTheDocument();
  });

  it('has default quantity of 1', () => {
    render(<NewOrderPage />);
    const quantityInput = screen.getByLabelText(/quantity/i);
    expect(quantityInput).toHaveValue(1);
  });

  it('renders status select trigger with default pending value', () => {
    render(<NewOrderPage />);
    // The radix select displays the value text in a span with data-slot="select-value"
    const selectValue = screen.getByRole('combobox');
    expect(selectValue).toBeInTheDocument();
    expect(selectValue).toHaveTextContent('pending');
  });
});
