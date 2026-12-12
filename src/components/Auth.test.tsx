import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Auth } from './Auth';
import { supabase } from '../lib/supabase';
import type { AuthError } from '@supabase/supabase-js';

// Mock Supabase client
vi.mock('../lib/supabase', () => {
  return {
    supabase: {
      from: vi.fn(() => {
        const queryBuilder: Record<string, unknown> = {
          select: vi.fn(() => queryBuilder),
          eq: vi.fn(() => queryBuilder),
          single: vi.fn().mockResolvedValue({ data: null, error: null }),
          maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
          insert: vi.fn().mockResolvedValue({ data: null, error: null }),
          update: vi.fn(() => queryBuilder),
          delete: vi.fn(() => queryBuilder),
        };
        return queryBuilder;
      }),
      rpc: vi.fn().mockResolvedValue({ data: false, error: null }),
      auth: {
        signInWithOtp: vi.fn().mockResolvedValue({ data: {}, error: null }),
        verifyOtp: vi.fn().mockResolvedValue({
          data: {
            user: { id: 'mock-user-1', phone: '+919876543210' },
            session: { access_token: 'mock-token' },
          },
          error: null,
        }),
        signInWithPassword: vi.fn().mockResolvedValue({
          data: { user: { id: 'mock-user-1' }, session: {} },
          error: null,
        }),
        signOut: vi.fn().mockResolvedValue({ error: null }),
        signUp: vi.fn().mockResolvedValue({
          data: { user: { id: 'mock-user-1' }, session: {} },
          error: null,
        }),
      },
    },
  };
});

describe('QuickHire public landing and authentication entry', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    localStorage.clear();
  });

  it('keeps authentication closed until Register or Login is selected', async () => {
    render(<Auth isGate currentLang="English" />);

    expect(screen.getByRole('button', { name: 'Register' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.queryByPlaceholderText(/Enter 10-digit mobile number/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Register' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter 10-digit mobile number/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Register' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Close authentication dialog' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('opens the existing sign-in flow from the top Login action', () => {
    render(<Auth isGate currentLang="English" />);

    fireEvent.click(screen.getByRole('button', { name: 'Login' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter 10-digit mobile number/i)).toBeInTheDocument();
  });

  it('opens a concise role-specific walkthrough and closes it with Escape', async () => {
    render(<Auth isGate currentLang="English" />);

    fireEvent.click(screen.getAllByRole('button', { name: 'See how it works' })[0]);
    expect(screen.getByRole('dialog', { name: 'For workers' })).toBeInTheDocument();
    expect(screen.getByText(/Create a worker account and add your skills/i)).toBeInTheDocument();
    expect(screen.getByRole('dialog').querySelectorAll('li')).toHaveLength(4);

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'For workers' })).not.toBeInTheDocument());
  });

  it('opens a feature guide when a public feature tile is selected', () => {
    render(<Auth isGate currentLang="English" />);

    fireEvent.click(screen.getByRole('button', { name: 'Learn about Worker profiles' }));
    expect(screen.getByRole('dialog', { name: 'Worker profiles' })).toBeInTheDocument();
    expect(screen.getByText(/Private account and payment details remain separate from public profile information/i)).toBeInTheDocument();
    expect(screen.getByText(/What you can do/i)).toBeInTheDocument();
  });
});

describe('Auth Component with Supabase Native Phone Authentication', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(supabase.from).mockImplementation(() => {
      const queryBuilder: Record<string, unknown> = {};
      Object.assign(queryBuilder, {
        select: vi.fn(() => queryBuilder),
        eq: vi.fn(() => queryBuilder),
        single: vi.fn().mockResolvedValue({ data: null, error: null }),
        maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
        insert: vi.fn().mockResolvedValue({ data: null, error: null }),
        update: vi.fn(() => queryBuilder),
        delete: vi.fn(() => queryBuilder),
      });
      return queryBuilder as never;
    });
    sessionStorage.clear();
    localStorage.clear();
  });

  it('renders dual authentication tabs: Mobile OTP (+91) and Email Login', () => {
    render(<Auth isOpen={true} isGate={false} currentLang="English" />);

    expect(screen.getByText('Mobile OTP (+91)')).toBeInTheDocument();
    expect(screen.getByText('Email Login')).toBeInTheDocument();
  });

  it('renders country code selector defaulting to India (+91)', () => {
    render(<Auth isOpen={true} isGate={false} currentLang="English" />);

    const select = screen.getByLabelText(/Country Code/i) as HTMLSelectElement;
    expect(select).toBeInTheDocument();
    expect(select.value).toBe('+91');
    expect(screen.getByText(/IN \+91 \(India\)/i)).toBeInTheDocument();
  });

  it('allows switching between Mobile OTP and Email Login tabs', () => {
    render(<Auth isOpen={true} isGate={false} currentLang="English" />);

    expect(screen.getByPlaceholderText(/Enter 10-digit mobile number/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText('Email Login'));
    expect(screen.getByPlaceholderText(/name@example.com/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText('Mobile OTP (+91)'));
    expect(screen.getByPlaceholderText(/Enter 10-digit mobile number/i)).toBeInTheDocument();
  });

  it('validates mobile number before requesting OTP', async () => {
    render(<Auth isOpen={true} isGate={false} currentLang="English" />);

    const sendBtn = screen.getByRole('button', { name: /Send OTP/i });
    fireEvent.click(sendBtn);

    await waitFor(() => {
      expect(screen.getByText(/Please enter a valid 10-digit mobile number/i)).toBeInTheDocument();
    });
    expect(supabase.auth.signInWithOtp).not.toHaveBeenCalled();
  });

  it('requests real SMS verification via Supabase Auth signInWithOtp and normalizes to E.164', async () => {
    render(<Auth isOpen={true} isGate={false} currentLang="English" />);

    const phoneInput = screen.getByPlaceholderText(/Enter 10-digit mobile number/i);
    fireEvent.change(phoneInput, { target: { value: '9876543210' } });

    const sendBtn = screen.getByRole('button', { name: /Send OTP/i });
    fireEvent.click(sendBtn);

    await waitFor(() => {
      expect(supabase.auth.signInWithOtp).toHaveBeenCalledWith({
        phone: '+919876543210',
        options: { channel: 'sms', shouldCreateUser: false },
      });
      // Verifies eligible message
      expect(screen.getByText(/If the number is eligible, a verification code will be sent by SMS/i)).toBeInTheDocument();
      // Verifies masked phone number display
      expect(screen.getAllByText(/\+91 \*\*\*\*\*\*3210/i).length).toBeGreaterThanOrEqual(1);
      // Dedicated 6-digit OTP entry interface
      expect(screen.getByPlaceholderText(/Enter 6-digit OTP/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Verify & Sign In/i })).toBeInTheDocument();
    });

    // CRITICAL SECURITY ASSERTION: No actual OTP is EVER displayed in the DOM
    expect(screen.queryByText(/Demo OTP:/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Auto-fill/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/Fast2SMS/i)).not.toBeInTheDocument();
  });

  it('displays resend cooldown timer and prevents premature resend requests', async () => {
    render(<Auth isOpen={true} isGate={false} currentLang="English" />);

    const phoneInput = screen.getByPlaceholderText(/Enter 10-digit mobile number/i);
    fireEvent.change(phoneInput, { target: { value: '9876543210' } });
    fireEvent.click(screen.getByRole('button', { name: /Send OTP/i }));

    await waitFor(() => {
      // Cooldown timer is visible and button is disabled
      const resendBtn = screen.getByRole('button', { name: /Resend code in \d+s/i });
      expect(resendBtn).toBeInTheDocument();
      expect(resendBtn).toBeDisabled();
    });
  });

  it('allows user to change phone number and returns to request step', async () => {
    render(<Auth isOpen={true} isGate={false} currentLang="English" />);

    const phoneInput = screen.getByPlaceholderText(/Enter 10-digit mobile number/i);
    fireEvent.change(phoneInput, { target: { value: '9876543210' } });
    fireEvent.click(screen.getByRole('button', { name: /Send OTP/i }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Change Phone Number/i })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Change Phone Number/i }));

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Enter 10-digit mobile number/i)).toBeInTheDocument();
      expect(screen.queryByPlaceholderText(/Enter 6-digit OTP/i)).not.toBeInTheDocument();
    });
  });

  it('verifies 6-digit OTP code via Supabase Auth verifyOtp and triggers onLoginSuccess', async () => {
    const onLoginSuccessMock = vi.fn();
    render(
      <Auth
        isOpen={true}
        isGate={false}
        currentLang="English"
        onLoginSuccess={onLoginSuccessMock}
      />
    );

    const phoneInput = screen.getByPlaceholderText(/Enter 10-digit mobile number/i);
    fireEvent.change(phoneInput, { target: { value: '9876543210' } });
    fireEvent.click(screen.getByRole('button', { name: /Send OTP/i }));

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Enter 6-digit OTP/i)).toBeInTheDocument();
    });

    const otpInput = screen.getByPlaceholderText(/Enter 6-digit OTP/i);
    fireEvent.change(otpInput, { target: { value: '654321' } });

    const verifyBtn = screen.getByRole('button', { name: /Verify & Sign In/i });
    fireEvent.click(verifyBtn);

    await waitFor(() => {
      expect(supabase.auth.verifyOtp).toHaveBeenCalledWith({
        phone: '+919876543210',
        token: '654321',
        type: 'sms',
      });
      expect(onLoginSuccessMock).toHaveBeenCalledWith(
        expect.objectContaining({ id: 'mock-user-1' }),
        'worker'
      );
    });
  });

  it('does not enter the app when authenticated profile synchronization fails', async () => {
    const onLoginSuccessMock = vi.fn();
    let maybeSingleCalls = 0;

    const queryBuilder: Record<string, unknown> = {
      select: vi.fn(() => queryBuilder),
      eq: vi.fn(() => queryBuilder),
      maybeSingle: vi.fn().mockImplementation(async () => {
        maybeSingleCalls += 1;
        if (maybeSingleCalls === 1) {
          // The authoritative admin lookup finds no admin grant.
          return { data: null, error: null };
        }
        // The normal profile lookup fails, so the app must not start in a partial state.
        return { data: null, error: { message: 'Database unavailable' } };
      }),
      single: vi.fn().mockResolvedValue({ data: null, error: null }),
      insert: vi.fn().mockResolvedValue({ data: null, error: null }),
      update: vi.fn(() => queryBuilder),
      delete: vi.fn(() => queryBuilder),
    };
    vi.mocked(supabase.from).mockImplementation(() => queryBuilder as never);

    render(
      <Auth
        isOpen={true}
        isGate={false}
        currentLang="English"
        onLoginSuccess={onLoginSuccessMock}
      />
    );

    fireEvent.change(screen.getByPlaceholderText(/Enter 10-digit mobile number/i), {
      target: { value: '9876543210' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Send OTP/i }));

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Enter 6-digit OTP/i)).toBeInTheDocument();
    });

    fireEvent.change(screen.getByPlaceholderText(/Enter 6-digit OTP/i), {
      target: { value: '654321' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Verify & Sign In/i }));

    await waitFor(() => {
      expect(screen.getByText(/could not finish setting up your profile/i)).toBeInTheDocument();
    });

    expect(onLoginSuccessMock).not.toHaveBeenCalled();
    expect(supabase.auth.signOut).toHaveBeenCalled();
  });

  it('does not grant admin profile roles from browser-side authentication', async () => {
    const onLoginSuccessMock = vi.fn();
    const adminQuery: Record<string, unknown> = {
      select: vi.fn(() => adminQuery),
      eq: vi.fn(() => adminQuery),
      maybeSingle: vi.fn().mockResolvedValue({
        data: { role: 'super_admin', is_active: true, verified_email: null, verified_phone: null },
        error: null,
      }),
    };
    vi.mocked(supabase.from).mockImplementation(() => adminQuery as never);

    render(
      <Auth
        isOpen={true}
        isGate={false}
        currentLang="English"
        onLoginSuccess={onLoginSuccessMock}
      />
    );

    fireEvent.change(screen.getByPlaceholderText(/Enter 10-digit mobile number/i), {
      target: { value: '9876543210' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Send OTP/i }));

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Enter 6-digit OTP/i)).toBeInTheDocument();
    });

    fireEvent.change(screen.getByPlaceholderText(/Enter 6-digit OTP/i), {
      target: { value: '654321' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Verify & Sign In/i }));

    await waitFor(() => {
      expect(onLoginSuccessMock).toHaveBeenCalledWith(
        expect.objectContaining({ id: 'mock-user-1' }),
        'admin'
      );
    });

    expect(supabase.from).toHaveBeenCalledWith('admin_users');
    expect(supabase.from).not.toHaveBeenCalledWith('profiles');
  });

  it('blocks suspended accounts and never enters the authenticated app', async () => {
    const onLoginSuccessMock = vi.fn();
    let maybeSingleCalls = 0;
    const queryBuilder: Record<string, unknown> = {
      select: vi.fn(() => queryBuilder),
      eq: vi.fn(() => queryBuilder),
      maybeSingle: vi.fn().mockImplementation(async () => {
        maybeSingleCalls += 1;
        if (maybeSingleCalls === 1) {
          // No administrator grant.
          return { data: null, error: null };
        }
        return {
          data: {
            id: 'mock-user-1',
            role: 'worker',
            account_status: 'suspended',
            full_name: 'Suspended Worker',
          },
          error: null,
        };
      }),
      single: vi.fn().mockResolvedValue({ data: null, error: null }),
      insert: vi.fn().mockResolvedValue({ data: null, error: null }),
      update: vi.fn(() => queryBuilder),
      delete: vi.fn(() => queryBuilder),
    };
    vi.mocked(supabase.from).mockImplementation(() => queryBuilder as never);

    render(
      <Auth
        isOpen={true}
        isGate={false}
        currentLang="English"
        onLoginSuccess={onLoginSuccessMock}
      />
    );

    fireEvent.change(screen.getByPlaceholderText(/Enter 10-digit mobile number/i), {
      target: { value: '9876543210' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Send OTP/i }));

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Enter 6-digit OTP/i)).toBeInTheDocument();
    });

    fireEvent.change(screen.getByPlaceholderText(/Enter 6-digit OTP/i), {
      target: { value: '654321' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Verify & Sign In/i }));

    await waitFor(() => {
      expect(screen.getByText(/Your QuickHire account is suspended/i)).toBeInTheDocument();
    });

    expect(onLoginSuccessMock).not.toHaveBeenCalled();
    expect(supabase.auth.signOut).toHaveBeenCalled();
  });

  it('displays clear error when OTP verification fails and rejects invalid codes', async () => {
    vi.mocked(supabase.auth.verifyOtp).mockResolvedValueOnce({
      data: { user: null, session: null },
      error: { message: 'Invalid verification token' } as unknown as AuthError,
    });

    render(<Auth isOpen={true} isGate={false} currentLang="English" />);

    const phoneInput = screen.getByPlaceholderText(/Enter 10-digit mobile number/i);
    fireEvent.change(phoneInput, { target: { value: '9876543210' } });
    fireEvent.click(screen.getByRole('button', { name: /Send OTP/i }));

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Enter 6-digit OTP/i)).toBeInTheDocument();
    });

    const otpInput = screen.getByPlaceholderText(/Enter 6-digit OTP/i);
    fireEvent.change(otpInput, { target: { value: '000000' } });

    fireEvent.click(screen.getByRole('button', { name: /Verify & Sign In/i }));

    await waitFor(() => {
      expect(screen.getByText(/Invalid verification code/i)).toBeInTheDocument();
    });
  });

  it('renders translated tabs, labels, and buttons in Hindi without any demo OTP disclosure', () => {
    render(<Auth isOpen={true} isGate={false} currentLang="हिंदी (Hindi)" />);

    expect(screen.getByText('मोबाइल ओटीपी (+91)')).toBeInTheDocument();
    expect(screen.getByText('ईमेल लॉगिन')).toBeInTheDocument();

    fireEvent.click(screen.getByText('ईमेल लॉगिन'));
    expect(screen.getByText('ईमेल पता')).toBeInTheDocument();
    expect(screen.getByText('पासवर्ड')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /साइन इन \(कामगार\)/i })).toBeInTheDocument();
  });

  it('toggles between Sign In and Sign Up modes in Email mode', () => {
    render(<Auth isOpen={true} isGate={false} currentLang="English" />);

    fireEvent.click(screen.getByText('Email Login'));

    expect(screen.getByRole('button', { name: /Sign In \(Worker\)/i })).toBeInTheDocument();
    expect(screen.getByText(/Don't have an account\?/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Sign Up/i }));

    expect(screen.getByRole('button', { name: /Create Worker Account/i })).toBeInTheDocument();
    expect(screen.getByText(/Already have an account\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Minimum 6 characters required/i)).toBeInTheDocument();
  });

  it('rejects an existing account with an unrecognized role instead of routing it as a worker', async () => {
    const onLoginSuccessMock = vi.fn();
    let maybeSingleCalls = 0;
    const queryBuilder: Record<string, unknown> = {
      select: vi.fn(() => queryBuilder),
      eq: vi.fn(() => queryBuilder),
      maybeSingle: vi.fn().mockImplementation(async () => {
        maybeSingleCalls += 1;
        if (maybeSingleCalls === 1) {
          return { data: null, error: null }; // No verified administrator grant.
        }
        return {
          data: { id: 'mock-user-1', role: 'unexpected-role', account_status: 'active' },
          error: null,
        };
      }),
      single: vi.fn().mockResolvedValue({ data: null, error: null }),
      insert: vi.fn().mockResolvedValue({ data: null, error: null }),
      update: vi.fn(() => queryBuilder),
      delete: vi.fn(() => queryBuilder),
    };
    vi.mocked(supabase.from).mockImplementation(() => queryBuilder as never);

    render(
      <Auth
        isOpen={true}
        isGate={false}
        currentLang="English"
        onLoginSuccess={onLoginSuccessMock}
      />
    );

    fireEvent.change(screen.getByPlaceholderText(/Enter 10-digit mobile number/i), {
      target: { value: '9876543210' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Send OTP/i }));
    await waitFor(() => expect(screen.getByPlaceholderText(/Enter 6-digit OTP/i)).toBeInTheDocument());

    fireEvent.change(screen.getByPlaceholderText(/Enter 6-digit OTP/i), {
      target: { value: '654321' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Verify & Sign In/i }));

    await waitFor(() => {
      expect(screen.getByText(/account role could not be verified/i)).toBeInTheDocument();
    });
    expect(onLoginSuccessMock).not.toHaveBeenCalled();
    expect(supabase.auth.signOut).toHaveBeenCalled();
  });

});
