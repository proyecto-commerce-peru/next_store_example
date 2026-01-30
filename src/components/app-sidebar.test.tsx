import {describe, it, expect, vi, beforeEach} from 'vitest';
import {render, screen} from '@testing-library/react';
import {AppSidebar} from './app-sidebar';
import {SidebarProvider} from '@/components/ui/sidebar';

// Track the pathname value
let mockPathname = '/';

// Mock the usePathname hook
vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
}));

function renderAppSidebar() {
  return render(
    <SidebarProvider>
      <AppSidebar />
    </SidebarProvider>,
  );
}

describe('AppSidebar', () => {
  beforeEach(() => {
    mockPathname = '/';
  });

  it('renders the app title', () => {
    renderAppSidebar();
    expect(screen.getByText('Store App')).toBeInTheDocument();
  });

  it('renders navigation label', () => {
    renderAppSidebar();
    expect(screen.getByText('Navigation')).toBeInTheDocument();
  });

  it('renders Home navigation link', () => {
    renderAppSidebar();
    expect(screen.getByRole('link', {name: /home/i})).toBeInTheDocument();
  });

  it('renders Orders navigation link', () => {
    renderAppSidebar();
    expect(screen.getByRole('link', {name: /orders/i})).toBeInTheDocument();
  });

  it('Home link points to /', () => {
    renderAppSidebar();
    const homeLink = screen.getByRole('link', {name: /home/i});
    expect(homeLink).toHaveAttribute('href', '/');
  });

  it('Orders link points to /orders', () => {
    renderAppSidebar();
    const ordersLink = screen.getByRole('link', {name: /orders/i});
    expect(ordersLink).toHaveAttribute('href', '/orders');
  });

  it('marks Home as active when on home page', () => {
    mockPathname = '/';
    renderAppSidebar();
    const homeLink = screen.getByRole('link', {name: /home/i});
    expect(homeLink).toHaveAttribute('data-active', 'true');
  });

  it('marks Orders as active when on orders page', () => {
    mockPathname = '/orders';
    renderAppSidebar();
    const ordersLink = screen.getByRole('link', {name: /orders/i});
    expect(ordersLink).toHaveAttribute('data-active', 'true');
  });

  it('marks Orders as active when on orders subpage', () => {
    mockPathname = '/orders/123';
    renderAppSidebar();
    const ordersLink = screen.getByRole('link', {name: /orders/i});
    expect(ordersLink).toHaveAttribute('data-active', 'true');
  });

  it('Home is not active when on orders page', () => {
    mockPathname = '/orders';
    renderAppSidebar();
    const homeLink = screen.getByRole('link', {name: /home/i});
    expect(homeLink).toHaveAttribute('data-active', 'false');
  });
});
