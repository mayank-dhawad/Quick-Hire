import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import React from 'react';
import App from '../App';

// Mock Supabase
vi.mock('../lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn().mockResolvedValue({ data: { session: null }, error: null }),
      onAuthStateChange: vi.fn().mockReturnValue({
        data: { subscription: { unsubscribe: vi.fn() } },
      }),
      signOut: vi.fn().mockResolvedValue({ error: null }),
    },
    from: vi.fn().mockReturnValue({
      select: vi.fn().mockReturnThis(),
      in: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
      single: vi.fn().mockResolvedValue({ data: null, error: null }),
      maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
      insert: vi.fn().mockResolvedValue({ data: null, error: null }),
      upsert: vi.fn().mockResolvedValue({ data: null, error: null }),
      update: vi.fn().mockResolvedValue({ data: null, error: null }),
    }),
    rpc: vi.fn().mockResolvedValue({ data: false, error: null }),
  },
}));

describe('QuickHire Application Routing & Access Isolation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    sessionStorage.clear();
    window.history.pushState(null, '', '/');
  });

  it('renders public QuickHire homepage and User/Worker Login for unauthenticated visitor on root "/"', async () => {
    window.history.pushState(null, '', '/');
    render(<App />);

    // Waits for authChecking screen to resolve
    await waitFor(() => {
      expect(screen.queryByText(/Verifying authentication/i)).not.toBeInTheDocument();
    });

    // Root URL must remain at '/' and never be redirected to '/admin' or '/admin/login'
    expect(window.location.pathname).toBe('/');

    // User/Worker Login button must be visible in public navigation
    expect(screen.getAllByRole('button', { name: /^Login$/i }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('button', { name: /^Register$/i }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('heading', { name: /Connecting rural talent with local opportunities/i })).toBeInTheDocument();

    // Must NOT render Admin Security Portal or Admin Dashboard suite
    expect(screen.queryByText(/Administrator Authentication/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Loading Admin Governance Suite/i)).not.toBeInTheDocument();
  });

  it('allows intentional access to "/admin/login" without forcing public visitors into it', async () => {
    window.history.pushState(null, '', '/admin/login');
    render(<App />);

    // Should load the Admin Security Portal
    await waitFor(() => {
      expect(screen.getByText(/Administrator Authentication/i)).toBeInTheDocument();
    });

    expect(window.location.pathname).toBe('/admin/login');

    // Admin authentication features must be present
    expect(screen.getByText(/Public Portal/i)).toBeInTheDocument();
  });

  it('repairs a missing workers row when an existing worker session is restored', async () => {
    const mockUser = {
      id: 'legacy-worker-user',
      email: 'legacy-worker@quickhire.in',
      user_metadata: { full_name: 'Legacy Worker' },
    };
    const { supabase } = await import('../lib/supabase');
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: mockUser as unknown as import('@supabase/supabase-js').User } as unknown as import('@supabase/supabase-js').Session },
      error: null,
    });

    const workerInsert = vi.fn().mockResolvedValue({ data: null, error: null });
    vi.mocked(supabase.from).mockImplementation(((table: string) => {
      const builder: Record<string, unknown> = {};
      builder.select = vi.fn(() => builder);
      builder.eq = vi.fn(() => builder);
      builder.in = vi.fn(() => builder);
      builder.order = vi.fn(() => builder);
      builder.single = vi.fn().mockResolvedValue({ data: null, error: null });
      builder.maybeSingle = vi.fn().mockResolvedValue(
        table === 'profiles'
          ? { data: { id: mockUser.id, role: 'worker', account_status: 'active', can_manage_rentals: false }, error: null }
          : { data: null, error: null }
      );
      builder.insert = workerInsert;
      builder.upsert = vi.fn().mockResolvedValue({ data: null, error: null });
      builder.update = vi.fn(() => builder);
      return builder;
    }) as unknown as typeof supabase.from);

    render(<App />);

    await waitFor(() => {
      expect(workerInsert).toHaveBeenCalledWith({
        id: mockUser.id,
        category: 'Daily work',
        skills: [],
        is_available: true,
      });
    });
  });

  it('does not trust a forged browser admin-session marker to open the admin console', async () => {
    const { supabase } = await import('../lib/supabase');
    vi.mocked(supabase.auth.getSession).mockResolvedValue({ data: { session: null }, error: null });
    sessionStorage.setItem('quickhire_admin_auth_session', JSON.stringify({
      user: { id: 'forged-admin-user', email: 'fake@example.com' },
      adminRole: 'super_admin',
      authMethod: 'email',
      verifiedIdentifier: 'fake@example.com',
      authenticatedAt: Date.now(),
      expiresAt: Date.now() + 60_000,
      sessionToken: 'forged-session-token',
    }));

    window.history.pushState(null, '', '/admin');
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/Administrator Authentication/i)).toBeInTheDocument();
    });

    expect(screen.queryByText(/Overview & Metrics/i)).not.toBeInTheDocument();
    expect(window.location.pathname).toBe('/admin');
  });

  it('allows admin users with saved session to visit root "/" without forced redirect to "/admin"', async () => {
    // Simulate saved admin user in localStorage
    const mockAdminUser = {
      id: 'admin-uuid-1234',
      email: 'workconnectapk@gmail.com',
      user_metadata: { full_name: 'Platform Administrator' },
    };
    localStorage.setItem('quickhire_user_session', JSON.stringify(mockAdminUser));
    localStorage.setItem('quickhire_user_role', 'admin');

    window.history.pushState(null, '', '/');
    render(<App />);

    await waitFor(() => {
      expect(screen.queryByText(/Verifying authentication/i)).not.toBeInTheDocument();
    });

    // Path must remain root '/' — no forced hijack to '/admin'
    expect(window.location.pathname).toBe('/');
  });

  it('guarantees single initialization and prevents infinite request storm on authenticated session', async () => {
    const mockUser = {
      id: 'worker-user-999',
      email: 'worker@quickhire.in',
      phone: '+919876543210',
      user_metadata: { full_name: 'Ramesh Worker' },
    };

    const { supabase } = await import('../lib/supabase');
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: mockUser as unknown as import('@supabase/supabase-js').User } as unknown as import('@supabase/supabase-js').Session },
      error: null,
    });

    render(<App />);

    await waitFor(() => {
      expect(screen.queryByText(/Verifying authentication/i)).not.toBeInTheDocument();
    });

    // Verify that Supabase from() calls for user data and catalogs are strictly bounded
    const fromCalls = vi.mocked(supabase.from).mock.calls.map(([table]) => table);
    const profileCalls = fromCalls.filter((t) => t === 'profiles').length;
    const jobRecordCalls = fromCalls.filter((t) => t === 'job_records').length;
    const jobCalls = fromCalls.filter((t) => t === 'jobs').length;

    // Must be strictly bounded and never enter an infinite request loop
    expect(profileCalls).toBeLessThanOrEqual(2);
    expect(jobRecordCalls).toBeLessThanOrEqual(2);
    expect(jobCalls).toBeLessThanOrEqual(3);
  });
});
