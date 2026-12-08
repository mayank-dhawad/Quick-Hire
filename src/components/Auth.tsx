import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { User } from '@supabase/supabase-js';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  Globe2,
  Building2,
  Users,
  PhoneCall,
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  KeyRound,
  ArrowRight,
  Briefcase,
  ClipboardList,
  Wallet,
  CalendarDays,
  Tractor,
  Smartphone,
  Search,
  X,
  Headphones,
  Info,
} from 'lucide-react';
import { speakText, getVoiceGuidance } from '../lib/speech';
import { VoiceSpeakerButton } from './VoiceSpeakerButton';
import { getTranslation, normalizeLanguage, SUPPORTED_LANGUAGES } from '../lib/translations';
import { AccessibleVoiceBar } from './AccessibleVoiceBar';
import { VoiceAssistanceToggle } from './VoiceAssistanceToggle';
import { verifyAdminStatus, ensureAdminSession } from '../lib/adminAuth';
import { navigateTo } from '../lib/adminRouter';

const EMAIL_REGEX = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;

const COUNTRY_CODES = [
  { code: '+91', country: 'India', flag: 'IN' },
  { code: '+1', country: 'US / Canada', flag: 'US' },
  { code: '+44', country: 'UK', flag: 'UK' },
  { code: '+971', country: 'UAE', flag: 'AE' },
  { code: '+977', country: 'Nepal', flag: 'NP' },
  { code: '+880', country: 'Bangladesh', flag: 'BD' },
];

interface AuthProps {
  isOpen?: boolean;
  onClose?: () => void;
  currentLang?: string;
  isGate?: boolean;
  onLoginSuccess?: (user: User, role: 'worker' | 'employer' | 'admin') => void;
  onLangChange?: (lang: string) => void;
}

export function Auth({
  isOpen = true,
  onClose,
  currentLang = 'English',
  isGate = false,
  onLoginSuccess,
  onLangChange,
}: AuthProps) {
  // 1. Dual authentication mode: 'phone' or 'email'
  const [authType, setAuthType] = useState<'phone' | 'email'>('phone');

  // Phone Authentication states (Fast2SMS SMS Hook via Supabase Auth)
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'request' | 'verify'>('request');
  const [resendCooldown, setResendCooldown] = useState(0);

  // Email Authentication states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isPublicAuthOpen, setIsPublicAuthOpen] = useState(false);
  const [showForgotBox, setShowForgotBox] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  // Common UI & async loading states
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');
  const [selectedRole, setSelectedRole] = useState<'worker' | 'employer'>('worker');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [publicInfoDialog, setPublicInfoDialog] = useState<{
    kind: 'role' | 'feature';
    title: string;
    description: string;
    steps: string[];
    role?: 'worker' | 'employer' | 'admin';
  } | null>(null);

  useEffect(() => {
    if (!publicInfoDialog) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPublicInfoDialog(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [publicInfoDialog]);

  // Resend OTP cooldown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const phonePrompt = getVoiceGuidance('phoneInput', currentLang);
  const otpPrompt = getVoiceGuidance('otpInput', currentLang);
  const rolePrompt = getVoiceGuidance('roleSelection', currentLang);
  const emailPrompt = getVoiceGuidance('emailInput', currentLang);
  const passwordPrompt = getVoiceGuidance('passwordInput', currentLang);

  const t = (key: string): string => getTranslation(currentLang, key);
  const prefersReducedMotion = useReducedMotion();

  const handleClose = () => {
    if (onClose) onClose();
    setStep('request');
    setAuthError('');
    setAuthNotice('');
    setOtp('');
    setPassword('');
    setConfirmPassword('');
    setFullName('');
    setShowForgotBox(false);
    setResendCooldown(0);
  };

  const handleRoleSelect = (role: 'worker' | 'employer') => {
    setSelectedRole(role);
    const roleConfirmations: Record<'worker' | 'employer', Record<string, string>> = {
      worker: {
        English: 'Worker role selected.',
        'हिंदी (Hindi)': 'श्रमिक कामगार चुना गया।',
        'मराठी (Marathi)': 'कामगार निवडले.',
        'বাংলা (Bengali)': 'কর্মী ভূমিকা নির্বাচিত হয়েছে।',
        'తెలుగు (Telugu)': 'కార్మికుని పాత్ర ఎంపిక చేయబడింది.',
      },
      employer: {
        English: 'Job Hirer role selected.',
        'हिंदी (Hindi)': 'नियोक्ता किसान चुना गया।',
        'मराठी (Marathi)': 'मालक शेतकरी निवडले.',
        'বাংলা (Bengali)': 'নিয়োগকর্তা ভূমিকা নির্বাচিত হয়েছে।',
        'తెలుగు (Telugu)': 'యజమాని పాత్ర ఎంపిక చేయబడింది.',
      },
    };
    const normLang = normalizeLanguage(currentLang);
    const confirmation = roleConfirmations[role]?.[normLang] || roleConfirmations[role]['English'];
    speakText(confirmation, currentLang);
  };

  // Centralized session & profile synchronization handler
  const handleAuthSuccess = async (authUser: User) => {
    try {
      // 1. Check if authenticated user is the designated platform administrator
      const adminCheck = await verifyAdminStatus(authUser.id);
      if (adminCheck.isAdmin) {
        ensureAdminSession(authUser, adminCheck.role, adminCheck.verifiedEmail, adminCheck.verifiedPhone);

        // Admin access is granted only by the server-verified admin_users/is_admin
        // checks above. Never create or promote an admin profile from browser code.

        setLoading(false);
        if (onLoginSuccess) {
          onLoginSuccess(authUser, 'admin');
        }
        if (onClose) {
          onClose();
        }
        speakText('Administrator session verified. Connecting to governance suite.', currentLang);
        navigateTo('/admin');
        return;
      }

      // 2. Normal citizen / worker / employer handling
      let existingProfile: { id: string; role: string; account_status?: string | null; full_name?: string | null } | null = null;
      try {
        const { data, error: profileLookupError } = await supabase
          .from('profiles')
          .select('id, role, account_status, full_name')
          .eq('id', authUser.id)
          .maybeSingle();
        if (profileLookupError) throw profileLookupError;
        existingProfile = data;

        if (existingProfile?.account_status === 'suspended') {
          throw new Error(t('authSuspendedAccount'));
        }

        const normalizedPhone = authUser.phone || (phone ? `${countryCode}${phone.replace(/\D/g, '')}` : null);

        if (!existingProfile) {
          // Brand-new registration: assign normal user role by default. Never accept an admin role.
          const assignedRole = selectedRole === 'employer' ? 'employer' : 'worker';
          const profileEmail = authUser.email && !authUser.email.endsWith('@quickhire.local') ? authUser.email : null;
          const userDisplayName = fullName.trim() || authUser.user_metadata?.full_name || (assignedRole === 'worker' ? 'QuickHire Worker' : 'QuickHire Employer');

          const newProfilePayload: Record<string, unknown> = {
            id: authUser.id,
            full_name: userDisplayName,
            phone_number: normalizedPhone,
            role: assignedRole,
            account_status: 'active',
          };
          if (profileEmail) {
            newProfilePayload.email = profileEmail;
          }

          if (assignedRole === 'employer') {
            // 1. Preferred server-authorized RPC onboarding path
            const { error: rpcErr } = await supabase.rpc('register_as_employer');
            if (rpcErr) {
              console.warn('register_as_employer RPC unavailable, falling back:', rpcErr);
              const { error: insErr } = await supabase.from('profiles').insert(newProfilePayload);
              if (insErr) {
                if (insErr.code === '42703' && 'email' in newProfilePayload) {
                  delete newProfilePayload.email;
                  const { error: retryError } = await supabase.from('profiles').insert(newProfilePayload);
                  if (retryError) throw retryError;
                } else {
                  throw insErr;
                }
              }
            } else {
              // Update additional profile fields after the server-authorized role registration.
              const metaUpdate: Record<string, unknown> = {};
              if (userDisplayName) metaUpdate.full_name = userDisplayName;
              if (normalizedPhone) metaUpdate.phone_number = normalizedPhone;
              if (profileEmail) metaUpdate.email = profileEmail;
              if (Object.keys(metaUpdate).length > 0) {
                const { error: metaUpdateError } = await supabase
                  .from('profiles')
                  .update(metaUpdate)
                  .eq('id', authUser.id);
                if (metaUpdateError) throw metaUpdateError;
              }
            }
          } else {
            // Worker registration
            const { error: insErr } = await supabase.from('profiles').insert(newProfilePayload);
            if (insErr) {
              if (insErr.code === '42703' && 'email' in newProfilePayload) {
                delete newProfilePayload.email;
                const { error: retryError } = await supabase.from('profiles').insert(newProfilePayload);
                if (retryError) throw retryError;
              } else {
                throw insErr;
              }
            }

            const { error: workerInsertError } = await supabase.from('workers').insert({
              id: authUser.id,
              category: 'Daily work',
              skills: [] as string[],
              is_available: true,
            });
            if (workerInsertError && workerInsertError.code !== '23505') throw workerInsertError;
          }

        } else {
          // Returning user: PRESERVE existing profile role and data. Do NOT overwrite saved role.
          // Suspended accounts cannot self-activate. Deactivated accounts are restored only after successful re-authentication.
          const updatePayload: Record<string, unknown> = {};

          if (authUser.email && !authUser.email.endsWith('@quickhire.local')) {
            updatePayload.email = authUser.email;
          }
          if (normalizedPhone) {
            updatePayload.phone_number = normalizedPhone;
          }

          if (Object.keys(updatePayload).length > 0) {
            const { error: updErr } = await supabase
              .from('profiles')
              .update(updatePayload)
              .eq('id', authUser.id);

            if (updErr) {
              if (updErr.code === '42703' && 'email' in updatePayload) {
                delete updatePayload.email;
                const { error: retryError } = await supabase
                  .from('profiles')
                  .update(updatePayload)
                  .eq('id', authUser.id);
                if (retryError) throw retryError;
              } else {
                throw updErr;
              }
            }
          }

          if (existingProfile.role === 'worker') {
            const { data: existingWorker, error: workerLookupError } = await supabase
              .from('workers')
              .select('id')
              .eq('id', authUser.id)
              .maybeSingle();

            if (workerLookupError) throw workerLookupError;
            if (!existingWorker) {
              const { error: workerInsertError } = await supabase.from('workers').insert({
                id: authUser.id,
                category: 'Daily work',
                skills: [] as string[],
                is_available: true,
              });
              if (workerInsertError && workerInsertError.code !== '23505') throw workerInsertError;
            }
          }

        }
      } catch (dbErr) {
        console.warn('Database profile sync failed:', dbErr);
        throw dbErr;
      }

      setLoading(false);
      setPhone('');
      setOtp('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setFullName('');
      setShowForgotBox(false);
      setStep('request');
      setResendCooldown(0);
      setAuthError('');
      setAuthNotice('');

      const resolvedRole: 'worker' | 'employer' = existingProfile
        ? (existingProfile.role === 'employer' ? 'employer' : 'worker')
        : selectedRole;

      if (existingProfile && existingProfile.account_status === 'deactivated') {
        speakText(t('accountRestoredSuccess'), currentLang);
      } else {
        speakText(`${t('loginGateTitle')}. ${resolvedRole === 'worker' ? t('roleWorker') : t('roleEmployer')}`, currentLang);
      }

      if (onLoginSuccess) {
        onLoginSuccess(authUser, resolvedRole);
      }
      if (onClose) {
        onClose();
      }
    } catch (err: unknown) {
      setLoading(false);
      console.error('Authentication succeeded but QuickHire profile setup failed:', err);
      try {
        await supabase.auth.signOut();
      } catch (signOutError) {
        console.warn('Could not clear the partially established auth session:', signOutError);
      }
      const failureMessage = err instanceof Error ? err.message : '';
      setAuthError(
        failureMessage.toLowerCase().includes('account is suspended')
          ? failureMessage
          : 'Your sign-in was verified, but QuickHire could not finish setting up your profile. Please try again. If this continues, contact support.'
      );
    }
  };

  // Mobile Phone OTP: Step 1 (Send OTP via Supabase Auth with Fast2SMS SMS Hook)
  const handleSendOtp = async (isResend = false) => {
    if (isResend && resendCooldown > 0) return;

    const cleanDigits = phone.replace(/\D/g, '');
    if (countryCode === '+91' && cleanDigits.length !== 10) {
      const errMsg = t('invalidPhone') || 'Please enter a valid 10-digit mobile number.';
      setAuthError(errMsg);
      speakText(errMsg, currentLang);
      return;
    }
    if (cleanDigits.length < 7 || cleanDigits.length > 15) {
      const errMsg = 'Please enter a valid mobile number (7-15 digits).';
      setAuthError(errMsg);
      speakText(errMsg, currentLang);
      return;
    }

    setLoading(true);
    setAuthError('');
    setAuthNotice('');

    const e164 = `${countryCode}${cleanDigits}`;

    try {
      const { error } = await supabase.auth.signInWithOtp({
        phone: e164,
        options: {
          channel: 'sms',
          shouldCreateUser: isSignUp,
        },
      });

      if (error) {
        setLoading(false);
        let friendlyError = error.message;
        const lower = error.message.toLowerCase();
        if (lower.includes('rate limit') || lower.includes('over_sms_provider_quota') || lower.includes('too many')) {
          friendlyError = 'Too many attempts. Please wait a few minutes before requesting another code.';
        } else if (lower.includes('unsupported') || lower.includes('not enabled') || lower.includes('provider')) {
          friendlyError = 'SMS verification service is temporarily unavailable. Please verify provider settings or contact support.';
        } else if (lower.includes('invalid phone') || lower.includes('e.164')) {
          friendlyError = 'Invalid phone number format. Please check your country code and mobile number.';
        }
        setAuthError(friendlyError);
        speakText(friendlyError, currentLang);
        return;
      }

      setLoading(false);
      setStep('verify');
      setResendCooldown(60);
      setAuthNotice('');
      speakText(otpPrompt, currentLang);
    } catch (err: unknown) {
      setLoading(false);
      const msg = err instanceof Error ? err.message : 'System error occurred while sending OTP.';
      setAuthError(msg);
      speakText(msg, currentLang);
    }
  };

  // Mobile Phone OTP: Step 2 (Verify OTP & Establish Authenticated Supabase Session)
  const handleVerifyOtp = async () => {
    const cleanDigits = phone.replace(/\D/g, '');
    const cleanOtp = otp.trim();

    if (!cleanOtp || cleanOtp.length !== 6) {
      const errMsg = t('invalidOtp') || 'Please enter the 6-digit OTP code.';
      setAuthError(errMsg);
      speakText(errMsg, currentLang);
      return;
    }

    setLoading(true);
    setAuthError('');
    setAuthNotice('');

    const e164 = `${countryCode}${cleanDigits}`;

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        phone: e164,
        token: cleanOtp,
        type: 'sms',
      });

      if (error || !data?.user) {
        setLoading(false);
        let errMsg = 'Invalid or expired OTP code. Please try again.';
        if (error?.message) {
          const lower = error.message.toLowerCase();
          if (lower.includes('expired')) {
            errMsg = 'The verification code has expired. Please request a new code.';
          } else if (lower.includes('invalid') || lower.includes('token') || lower.includes('code')) {
            errMsg = 'Invalid verification code. Please enter the 6-digit code received on your phone.';
          } else {
            errMsg = error.message;
          }
        }
        setAuthError(errMsg);
        speakText(errMsg, currentLang);
        return;
      }

      // Establish real authenticated Supabase session and synchronize profile
      await handleAuthSuccess(data.user);
    } catch (err: unknown) {
      setLoading(false);
      const msg = err instanceof Error ? err.message : 'Error verifying credentials.';
      setAuthError(msg);
      speakText(msg, currentLang);
    }
  };

  // Email & Password: Sign In or Sign Up
  const handleEmailAuth = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!EMAIL_REGEX.test(cleanEmail)) {
      const errMsg = t('invalidEmail');
      setAuthError(errMsg);
      speakText(errMsg, currentLang);
      return;
    }

    if (!cleanPassword || cleanPassword.length < 6) {
      const errMsg = t('invalidPassword');
      setAuthError(errMsg);
      speakText(errMsg, currentLang);
      return;
    }

    if (isSignUp && confirmPassword && cleanPassword !== confirmPassword.trim()) {
      const errMsg = t('authPasswordMismatch');
      setAuthError(errMsg);
      speakText(errMsg, currentLang);
      return;
    }

    setLoading(true);
    setAuthError('');
    setAuthNotice('');

    try {
      if (isSignUp) {
        const userDisplayName = fullName.trim() || (selectedRole === 'worker' ? 'QuickHire Worker' : 'QuickHire Employer');
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password: cleanPassword,
          options: {
            data: {
              role: selectedRole,
              full_name: userDisplayName,
            },
          },
        });

        if (error) {
          setLoading(false);
          setAuthError(error.message);
          speakText(error.message, currentLang);
          return;
        }

        if (data.user) {
          if (data.session) {
            await handleAuthSuccess(data.user);
          } else {
            setLoading(false);
            setAuthNotice(t('accountCreatedNotice'));
            setIsSignUp(false);
            speakText(t('accountCreatedSpeech'), currentLang);
          }
        } else {
          setLoading(false);
          setAuthError(t('registerError'));
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password: cleanPassword,
        });

        if (error) {
          setLoading(false);
          setAuthError(error.message);
          speakText(error.message, currentLang);
          return;
        }

        if (data.user) {
          await handleAuthSuccess(data.user);
        } else {
          setLoading(false);
          setAuthError(t('invalidCredentials'));
        }
      }
    } catch (err: unknown) {
      setLoading(false);
      const msg = err instanceof Error ? err.message : t('authSystemError');
      setAuthError(msg);
    }
  };

  // Password Recovery / Reset for Users
  const handleSendUserPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = (resetEmail || email).trim().toLowerCase();
    if (!EMAIL_REGEX.test(cleanEmail)) {
      const errMsg = t('invalidEmail');
      setAuthError(errMsg);
      speakText(errMsg, currentLang);
      return;
    }

    setLoading(true);
    setAuthError('');
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
      });

      if (error) {
        setAuthError(error.message);
        speakText(error.message, currentLang);
      } else {
        setAuthNotice(t('authPasswordResetSent'));
        setShowForgotBox(false);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : t('authPasswordResetError');
      setAuthError(msg);
    } finally {
      setLoading(false);
    }
  };

  // Reusable Form Inner Content
  const formContent = (
    <div className="space-y-6">
      {/* MODE SWITCHER: SIGN IN vs SIGN UP */}
      <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-2xl border border-slate-200">
        <button
          type="button"
          onClick={() => {
            setIsSignUp(false);
            setAuthError('');
            setAuthNotice('');
            setShowForgotBox(false);
            speakText(t('signInTitle'), currentLang);
          }}
          className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            !isSignUp
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/90'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <CheckCircle2 className={`w-3.5 h-3.5 ${!isSignUp ? 'text-emerald-600' : 'text-slate-300'}`} />
          <span>{t('authLoginTab')}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setIsSignUp(true);
            setAuthError('');
            setAuthNotice('');
            setShowForgotBox(false);
            speakText(t('createAccountTitle'), currentLang);
          }}
          className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            isSignUp
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/90'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Sparkles className={`w-3.5 h-3.5 ${isSignUp ? 'text-emerald-600' : 'text-slate-400'}`} />
          <span>{t('authRegisterTab')}</span>
        </button>
      </div>

      {/* 1. DUAL AUTH METHOD TAB SWITCHER */}
      <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-2xl border border-slate-200 shadow-2xs">
        <button
          type="button"
          onClick={() => {
            setAuthType('phone');
            setAuthError('');
            setAuthNotice('');
            speakText(`${t('tabMobileOtp')}. ${phonePrompt}`, currentLang);
          }}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
            authType === 'phone'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <PhoneCall className={`w-4 h-4 ${authType === 'phone' ? 'text-emerald-600' : 'text-slate-400'}`} />
          <span>{t('tabMobileOtp')}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setAuthType('email');
            setAuthError('');
            setAuthNotice('');
            speakText(`${t('tabEmailLogin')}. ${emailPrompt}`, currentLang);
          }}
          className={`shrink-0 py-2.5 px-3 rounded-xl text-[11px] sm:text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
            authType === 'email'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Mail className={`w-4 h-4 ${authType === 'email' ? 'text-blue-600' : 'text-slate-400'}`} />
          <span>{t('tabEmailLogin')}</span>
        </button>
      </div>

      {isSignUp && (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            {t('selectRolePrompt')}
          </label>
          <VoiceSpeakerButton
            text={rolePrompt}
            lang={currentLang}
            label="Listen to role selection instructions"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* WORKER CARD */}
          <button
            type="button"
            onClick={() => handleRoleSelect('worker')}
            className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-2 relative ${
              selectedRole === 'worker'
                ? 'border-[#138808] bg-emerald-50/70 ring-2 ring-[#138808]/20 shadow-sm'
                : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-emerald-100 text-[#138808]">
                  <Users className="w-4 h-4" />
                </span>
                <span className="font-heading font-extrabold text-xs sm:text-sm text-slate-900">
                  {t('roleWorker')}
                </span>
              </div>
              {selectedRole === 'worker' && (
                <CheckCircle2 className="w-5 h-5 text-[#138808] shrink-0" />
              )}
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              {t('roleWorkerDesc')}
            </p>
          </button>

          {/* EMPLOYER / JOB HIRER CARD */}
          <button
            type="button"
            onClick={() => handleRoleSelect('employer')}
            className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-2 relative ${
              selectedRole === 'employer'
                ? 'border-amber-500 bg-amber-50/70 ring-2 ring-amber-500/20 shadow-sm'
                : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-amber-100 text-amber-700">
                  <Building2 className="w-4 h-4" />
                </span>
                <span className="font-heading font-extrabold text-xs sm:text-sm text-slate-900">
                  {t('roleEmployer')}
                </span>
              </div>
              {selectedRole === 'employer' && (
                <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0" />
              )}
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              {t('roleEmployerDesc')}
            </p>
          </button>
        </div>
      </div>

      )}

      {authError && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
          <span>{authError}</span>
        </div>
      )}

      {authNotice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{authNotice}</span>
        </div>
      )}

      {/* 3. CONDITIONAL RENDER: PHONE OTP vs EMAIL */}
      {authType === 'phone' ? (
        step === 'request' ? (
          /* AUTH STEP 1: MOBILE NUMBER & COUNTRY CODE */
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  {t('mobileNumberLabel')}
                </label>
                <div className="flex items-center gap-2">
                  <VoiceSpeakerButton
                    text={phonePrompt}
                    lang={currentLang}
                    label="Listen to mobile number instruction"
                  />
                </div>
              </div>
              <div className="flex items-center border border-slate-300 rounded-xl focus-within:border-brand-500 shadow-2xs bg-white overflow-hidden">
                <div className="relative border-r border-slate-200 bg-slate-50">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    aria-label="Country Code"
                    className="appearance-none bg-transparent pl-3 pr-7 py-3.5 text-xs sm:text-sm font-bold text-slate-700 outline-none cursor-pointer"
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.code} ({c.country})
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400 text-[10px]">
                    ▼
                  </div>
                </div>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={countryCode === '+91' ? 10 : 15}
                  value={phone}
                  onClick={() => speakText(phonePrompt, currentLang)}
                  onFocus={() => speakText(phonePrompt, currentLang)}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder={countryCode === '+91' ? t('mobilePlaceholder') : 'Enter mobile number'}
                  className="w-full px-4 py-3.5 outline-none text-sm font-medium text-slate-900 bg-transparent"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleSendOtp(false)}
              disabled={loading}
              className="w-full py-3.5 rounded-xl text-sm font-bold bg-[#0f2942] hover:bg-[#1a3d60] text-white transition-all shadow-md shadow-[#0f2942]/20 disabled:opacity-70 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>{t('sendingVerificationSms')}</span>
                </span>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>
                    {`${t('sendOtpBtn')} (${selectedRole === 'worker' ? t('roleWorker') : t('roleEmployer')})`}
                  </span>
                </>
              )}
            </button>
          </div>
        ) : (
          /* AUTH STEP 2: DEDICATED 6-DIGIT OTP ENTRY & VERIFICATION */
          <div className="space-y-4">
            {/* Informational security card with masked phone number */}
            <div className="p-3.5 bg-blue-50/90 border border-blue-200 rounded-xl flex items-start gap-2.5 text-xs text-blue-950 shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold text-slate-800 leading-tight">
                  If the number is eligible, a verification code will be sent by SMS.
                </p>
                <p className="text-[11px] text-slate-600">
                  Sent to: <span className="font-mono font-bold text-slate-900">{`${countryCode} ******${phone.replace(/\D/g, '').slice(-4)}`}</span>
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  {t('otpCodeLabel')}
                </label>
                <VoiceSpeakerButton
                  text={otpPrompt}
                  lang={currentLang}
                  label="Listen to OTP code instruction"
                />
              </div>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onClick={() => speakText(otpPrompt, currentLang)}
                onFocus={() => speakText(otpPrompt, currentLang)}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder={t('otpPlaceholder')}
                className="w-full px-4 py-3.5 border border-slate-300 rounded-xl outline-none focus:border-brand-500 text-center tracking-widest text-lg font-bold text-slate-900 shadow-2xs bg-white"
              />
            </div>

            <button
              type="button"
              onClick={handleVerifyOtp}
              disabled={loading || otp.trim().length !== 6}
              className="w-full py-3.5 rounded-xl text-sm font-bold bg-[#138808] hover:bg-[#0f6f06] text-white transition-all shadow-md shadow-[#138808]/20 disabled:opacity-70 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>{t('verifyingBtn')}</span>
                </span>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>{t('verifySignIn')}</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => handleSendOtp(true)}
                disabled={loading || resendCooldown > 0}
                className="font-bold text-emerald-700 hover:text-emerald-800 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {resendCooldown > 0 ? `Resend code in ${resendCooldown}s` : 'Resend SMS code'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep('request');
                  setOtp('');
                  setAuthError('');
                  setAuthNotice('');
                }}
                className="font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                {t('changePhoneBtn')}
              </button>
            </div>
          </div>
        )
      ) : showForgotBox ? (
        /* INLINE PASSWORD RECOVERY FORM */
        <form onSubmit={handleSendUserPasswordReset} className="space-y-4 p-4 bg-blue-50/70 border border-blue-200 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-blue-600" />
              <span>{t('authResetPasswordTitle')}</span>
            </span>
            <button
              type="button"
              onClick={() => setShowForgotBox(false)}
              className="text-slate-400 hover:text-slate-600 text-xs cursor-pointer"
            >
              ✕
            </button>
          </div>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Enter your registered email address and we'll send you a secure link to recover your account.
          </p>
          <div className="flex items-center border border-slate-300 rounded-xl px-4 py-3 bg-white focus-within:border-brand-500 shadow-2xs">
            <Mail className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
            <input
              type="email"
              required
              value={resetEmail || email}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder={t('emailPlaceholder')}
              className="w-full outline-none text-xs sm:text-sm font-medium text-slate-900 bg-transparent"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl text-xs sm:text-sm font-bold bg-[#0f2942] hover:bg-[#1a3d60] text-white transition-all shadow-md shadow-[#0f2942]/20 disabled:opacity-70 flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? <span>{t('authSendingRecovery')}</span> : <span>{t('authSendRecoveryLink')}</span>}
          </button>
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => setShowForgotBox(false)}
              className="text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              ← Back to Sign In
            </button>
          </div>
        </form>
      ) : (
        /* EMAIL AUTHENTICATION FORM */
        <form onSubmit={handleEmailAuth} className="space-y-4">
          {/* Full Name field for first-time sign-up */}
          {isSignUp && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                {t('authFullName')}
              </label>
              <div className="flex items-center border border-slate-300 rounded-xl px-4 py-3.5 focus-within:border-brand-500 shadow-2xs bg-white">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t('authFullNamePlaceholder')}
                  className="w-full outline-none text-sm font-medium text-slate-900 bg-transparent"
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t('emailAddressLabel')}
              </label>
              <VoiceSpeakerButton
                text={emailPrompt}
                lang={currentLang}
                label="Listen to email address instruction"
              />
            </div>
            <div className="flex items-center border border-slate-300 rounded-xl px-4 py-3.5 focus-within:border-brand-500 shadow-2xs bg-white">
              <Mail className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
              <input
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                value={email}
                onClick={() => speakText(emailPrompt, currentLang)}
                onFocus={() => speakText(emailPrompt, currentLang)}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('emailPlaceholder')}
                className="w-full outline-none text-sm font-medium text-slate-900 bg-transparent"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t('passwordLabel')}
              </label>
              <div className="flex items-center gap-2">
                {!isSignUp && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowForgotBox(true);
                      setResetEmail(email);
                    }}
                    className="text-[11px] text-blue-600 hover:underline font-semibold cursor-pointer"
                  >
                    {t('authForgotPassword')}
                  </button>
                )}
                <VoiceSpeakerButton
                  text={passwordPrompt}
                  lang={currentLang}
                  label="Listen to password instruction"
                />
              </div>
            </div>
            <div className="relative flex items-center border border-slate-300 rounded-xl px-4 py-3.5 focus-within:border-brand-500 shadow-2xs bg-white">
              <Lock className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={password}
                onClick={() => speakText(passwordPrompt, currentLang)}
                onFocus={() => speakText(passwordPrompt, currentLang)}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t('passwordPlaceholder')}
                className="w-full outline-none text-sm font-medium text-slate-900 bg-transparent pr-8"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="text-slate-400 hover:text-slate-600 transition cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {isSignUp && (
              <p className="text-[11px] text-slate-500">{t('passwordMinLength')}</p>
            )}
          </div>

          {/* Confirm Password field for first-time sign-up */}
          {isSignUp && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                {t('authConfirmPassword')}
              </label>
              <div className="relative flex items-center border border-slate-300 rounded-xl px-4 py-3.5 focus-within:border-brand-500 shadow-2xs bg-white">
                <Lock className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  className="w-full outline-none text-sm font-medium text-slate-900 bg-transparent"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl text-sm font-bold bg-[#0f2942] hover:bg-[#1a3d60] text-white transition-all shadow-md shadow-[#0f2942]/20 disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {loading ? (
              <span>{isSignUp ? t('creatingAccountBtn') : t('signingInBtn')}</span>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>
                  {isSignUp
                    ? (selectedRole === 'worker' ? t('createWorkerAccountBtn') : t('createHirerAccountBtn'))
                    : (selectedRole === 'worker' ? t('signInWorkerBtn') : t('signInHirerBtn'))}
                </span>
              </>
            )}
          </button>

          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => {
                const nextMode = !isSignUp;
                setIsSignUp(nextMode);
                setAuthError('');
                setAuthNotice('');
                const switchNotice = nextMode ? t('createAccountTitle') : t('signInTitle');
                speakText(switchNotice, currentLang);
              }}
              className="text-xs font-medium text-slate-600 hover:text-brand-600 transition-colors"
            >
              {isSignUp ? (
                <span>
                  {t('alreadyHaveAccount')}{' '}
                  <strong className="text-brand-600 underline">{t('signInAction')}</strong>
                </span>
              ) : (
                <span>
                  {t('dontHaveAccount')}{' '}
                  <strong className="text-brand-600 underline">{t('signUpAction')}</strong>
                </span>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );

  // ================= RENDER A: PUBLIC QUICKHIRE LANDING PAGE =================
  if (isGate) {
    const openPublicAuth = (register: boolean) => {
      setIsSignUp(register);
      setAuthError('');
      setAuthNotice('');
      setShowForgotBox(false);
      setIsPublicAuthOpen(true);
    };
    const closePublicAuth = () => {
      setIsPublicAuthOpen(false);
      setStep('request');
      setAuthError('');
      setAuthNotice('');
      setOtp('');
      setPassword('');
      setConfirmPassword('');
      setFullName('');
      setShowForgotBox(false);
      setResendCooldown(0);
    };

    return (
      <div className="min-h-screen bg-[#fbfcf8] text-[#182b3a] font-sans overflow-x-hidden">
        <div className="h-1 w-full bg-gradient-to-r from-[#f28c28] via-white to-[#138808]" />
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#d9e2ec]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[76px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 sm:gap-5">
            <a href="#public-home" className="col-start-2 row-start-1 justify-self-center flex items-center gap-2 sm:gap-3 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#138808] focus-visible:ring-offset-4" aria-label="QuickHire home — return to top">
              <img src="/quickhire-logo.svg" alt="" className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl object-cover ring-1 ring-[#d9e2ec]" />
              <div>
                <div className="font-heading text-[22px] sm:text-[23px] leading-none font-black tracking-tight text-[#102a43]">Quick<span className="text-[#f28c28]">Hire</span></div>
                <p className="mt-1 text-[10px] sm:text-[11px] font-semibold tracking-wide text-slate-500">{t('appTagline')}</p>
              </div>
            </a>
            <nav aria-label="Public navigation" className="col-start-1 row-start-1 justify-self-start hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-semibold text-slate-600">
              <a href="#public-about" className="hover:text-[#138808]">{t('publicNavAbout')}</a>
              <a href="#public-how" className="hover:text-[#138808]">{t('publicNavHow')}</a>
              <a href="#public-features" className="hover:text-[#138808]">{t('publicNavFeatures')}</a>
              <a href="#public-faq" className="hover:text-[#138808]">{t('publicNavFaq')}</a>
              <a href="#public-safety" className="hover:text-[#138808]">{t('publicNavSafety')}</a>
              <a href="#public-contact" className="hover:text-[#138808]">{t('publicNavContact')}</a>
            </nav>
            <div className="col-start-3 row-start-1 justify-self-end flex items-center gap-2 sm:gap-3 shrink-0">
              <div className="relative hidden sm:block">
                <button type="button" aria-expanded={langMenuOpen} onClick={() => setLangMenuOpen(!langMenuOpen)} className="inline-flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  <Globe2 className="h-4 w-4 text-[#102a43]" />
                  <span className="hidden md:inline">{currentLang}</span>
                  <span className="md:hidden">{normalizeLanguage(currentLang)}</span>
                </button>
                <AnimatePresence>
                  {langMenuOpen && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-[#d9e2ec] bg-white p-1.5 shadow-lg">
                      {SUPPORTED_LANGUAGES.map((lang) => (
                        <button type="button" key={lang} onClick={() => { onLangChange?.(lang); setLangMenuOpen(false); }} className={currentLang === lang ? 'w-full rounded-lg px-3 py-2.5 text-left text-sm bg-emerald-50 text-[#138808] font-bold' : 'w-full rounded-lg px-3 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50'}>{lang}</button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <button type="button" aria-label={t('authRegisterTab')} onClick={() => openPublicAuth(true)} className="rounded-lg border border-[#102a43] bg-white px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-bold text-[#102a43] hover:bg-slate-50">{t('authRegisterTab')}</button>
              <button type="button" aria-label={t('authLoginTab')} onClick={() => openPublicAuth(false)} className="rounded-lg bg-[#102a43] px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#183b56]">{t('authLoginTab')}</button>
            </div>
          </div>
          <div className="sm:hidden border-t border-slate-100 px-4 py-2 flex items-center justify-between gap-3">
            <nav aria-label="Mobile public navigation" className="flex items-center gap-4 overflow-x-auto whitespace-nowrap text-xs font-semibold text-slate-600">
              <a href="#public-about">{t('publicNavAbout')}</a><a href="#public-how">{t('publicNavHow')}</a><a href="#public-features">{t('publicNavFeatures')}</a><a href="#public-faq">{t('publicNavFaq')}</a><a href="#public-safety">{t('publicNavSafety')}</a>
            </nav>
            <button type="button" onClick={() => setLangMenuOpen(!langMenuOpen)} className="shrink-0 text-xs font-semibold text-[#102a43]"><Globe2 className="inline h-3.5 w-3.5 mr-1" />{normalizeLanguage(currentLang)}</button>
          </div>
          {langMenuOpen && (
            <div className="sm:hidden absolute right-4 top-[118px] z-50 w-56 rounded-xl border border-[#d9e2ec] bg-white p-1.5 shadow-lg">
              {SUPPORTED_LANGUAGES.map((lang) => <button type="button" key={lang} onClick={() => { onLangChange?.(lang); setLangMenuOpen(false); }} className="block w-full rounded-lg px-3 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50">{lang}</button>)}
            </div>
          )}
        </header>

        <main id="public-home">
          <section className="relative isolate overflow-hidden border-b border-[#d9e2ec] bg-gradient-to-br from-white via-[#f8fbf8] to-[#fff7ed]">
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#138808]/[0.07] blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-[#f28c28]/[0.09] blur-3xl" />
            <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-24">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-3xl"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#138808]/20 bg-white/80 px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#137348] shadow-sm sm:text-xs">
                  <span className="h-2 w-2 rounded-full bg-[#138808]" />
                  {t('publicPlatformName')}
                </div>
                <h1 className="mt-6 max-w-3xl font-heading text-[2.55rem] font-black leading-[1.06] tracking-tight text-[#102a43] sm:text-5xl lg:text-[3.65rem]">
                  {t('publicHeroTitle')}
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">{t('publicHeroBody')}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" aria-label={`${t('authRegisterTab')} — QuickHire`} onClick={() => openPublicAuth(true)} className="qh-interactive inline-flex items-center gap-2 rounded-xl bg-[#102a43] px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#102a43]/15 hover:bg-[#183b56]">
                    {t('authRegisterTab')} <ArrowRight className="h-4 w-4" />
                  </button>
                  <button type="button" aria-label={`${t('authLoginTab')} — QuickHire`} onClick={() => openPublicAuth(false)} className="qh-interactive inline-flex items-center gap-2 rounded-xl border border-[#102a43]/20 bg-white px-5 py-3.5 text-sm font-extrabold text-[#102a43] hover:border-[#138808]/40 hover:bg-[#f5faf6]">
                    {t('authLoginTab')}
                  </button>
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#138808]" />{t('publicTrustSummary')}</span>
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: prefersReducedMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="w-full lg:justify-self-end"
              >
                <div className="relative rounded-[1.75rem] border border-white bg-white/90 p-3 shadow-[0_24px_70px_rgba(16,42,67,0.12)] backdrop-blur">
                  <div className="rounded-[1.25rem] bg-[#102a43] p-5 text-white sm:p-7">
                    <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-5">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b36d]">QuickHire</p>
                        <h2 className="mt-1 font-heading text-xl font-extrabold sm:text-2xl">{t('publicTrustSummary')}</h2>
                      </div>
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#f5b36d]"><Users className="h-6 w-6" /></div>
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-4">
                        <Users className="h-6 w-6 text-[#8ed2a6]" />
                        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#8ed2a6]">{t('publicWorkerTitle')}</p>
                        <p className="mt-1 text-sm font-semibold leading-snug text-white">{t('publicWorkerShort')}</p>
                      </div>
                      <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-4">
                        <Building2 className="h-6 w-6 text-[#ffc27e]" />
                        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#ffc27e]">{t('publicEmployerTitle')}</p>
                        <p className="mt-1 text-sm font-semibold leading-snug text-white">{t('publicEmployerShort')}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-start gap-3 rounded-xl bg-white/[0.08] p-4">
                      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#8ed2a6]" />
                      <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">{t('publicMobileAndLanguage')}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-3 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 sm:px-5">
                    <span>{t('publicWorkerTitle')}</span><span className="h-px flex-1 bg-[#d9e2ec]" /><span>{t('publicEmployerTitle')}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          <motion.section id="public-about" className="py-14 sm:py-20" initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}>
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-8">
              <div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#138808]">QuickHire</p><h2 className="mt-3 font-heading text-3xl font-black tracking-tight text-[#102a43] sm:text-4xl">{t('publicAboutTitle')}</h2><p className="mt-5 text-base leading-8 text-slate-600">{t('publicAboutBody')}</p></div>
              <div className="qh-surface rounded-2xl bg-white p-6 sm:p-8"><div className="flex items-center gap-3 text-[#102a43]"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff3e5]"><Info className="h-5 w-5 text-[#f28c28]" /></div><h3 className="font-heading text-xl font-extrabold">{t('publicProblemTitle')}</h3></div><p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">{t('publicProblemBody')}</p></div>
            </div>
          </motion.section>

          <section id="public-how" className="border-y border-[#d9e2ec] bg-white py-14 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-8 max-w-2xl"><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#138808]">{t('publicNavHow')}</p><h2 className="mt-3 font-heading text-3xl font-black tracking-tight text-[#102a43] sm:text-4xl">{t('publicHowTitle')}</h2></div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                <motion.article whileHover={prefersReducedMotion ? undefined : { y: -4 }} transition={{ duration: 0.2 }} className="qh-surface rounded-2xl bg-[#f7faf7] p-6 sm:p-7">
                  <div className="flex items-center gap-3 text-[#102a43]"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#138808] shadow-sm"><Users className="h-6 w-6" /></div><h3 className="font-heading text-xl font-extrabold">{t('publicWorkerTitle')}</h3></div>
                  <p className="mt-5 text-sm leading-7 text-slate-600">{t('publicWorkerBody')}</p>
                  <button type="button" onClick={() => setPublicInfoDialog({ kind: 'role', role: 'worker', title: t('publicWorkerTitle'), description: 'A worker uses QuickHire to create a work profile, find suitable local jobs and keep track of work activity.', steps: ['Create a worker account and add your skills, experience and preferred work area.', 'Browse available jobs and review the location, work details and offered wage.', 'Apply for a suitable job and follow its application status.', 'When selected, keep track of assigned work, attendance, completed work and wage records.'] })} className="qh-interactive mt-5 inline-flex items-center gap-2 rounded-lg border border-[#138808]/25 bg-white px-3 py-2 text-xs font-extrabold text-[#137348] hover:bg-[#eef8f4]">See how it works <ArrowRight className="h-3.5 w-3.5" /></button>
                  <div><button type="button" aria-label={`${t('authRegisterTab')} — ${t('publicWorkerTitle')}`} onClick={() => { setSelectedRole('worker'); openPublicAuth(true); }} className="qh-interactive mt-4 flex items-center gap-2 text-sm font-extrabold text-[#137348]">{t('authRegisterTab')} <ArrowRight className="h-4 w-4" /></button></div>
                </motion.article>
                <motion.article whileHover={prefersReducedMotion ? undefined : { y: -4 }} transition={{ duration: 0.2 }} className="qh-surface rounded-2xl bg-[#fffaf4] p-6 sm:p-7">
                  <div className="flex items-center gap-3 text-[#102a43]"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#f28c28] shadow-sm"><Briefcase className="h-6 w-6" /></div><h3 className="font-heading text-xl font-extrabold">{t('publicEmployerTitle')}</h3></div>
                  <p className="mt-5 text-sm leading-7 text-slate-600">{t('publicEmployerBody')}</p>
                  <button type="button" onClick={() => setPublicInfoDialog({ kind: 'role', role: 'employer', title: t('publicEmployerTitle'), description: 'An employer or job hirer uses QuickHire to publish work opportunities, find suitable local workers and coordinate assignments.', steps: ['Create an employer account and complete the organisation or hirer profile.', 'Post a job with the work description, location, dates, required skills and wage details.', 'Review worker profiles and incoming applications to find a suitable match.', 'Confirm assignments, coordinate attendance and record completed work and wages.'] })} className="qh-interactive mt-5 inline-flex items-center gap-2 rounded-lg border border-[#f28c28]/30 bg-white px-3 py-2 text-xs font-extrabold text-[#9a5714] hover:bg-[#fff3e5]">See how it works <ArrowRight className="h-3.5 w-3.5" /></button>
                  <button type="button" aria-label={`${t('authRegisterTab')} — ${t('publicEmployerTitle')}`} onClick={() => { setSelectedRole('employer'); openPublicAuth(true); }} className="qh-interactive mt-4 flex items-center gap-2 text-sm font-extrabold text-[#9a5714]">{t('authRegisterTab')} <ArrowRight className="h-4 w-4" /></button>
                </motion.article>
                <motion.article whileHover={prefersReducedMotion ? undefined : { y: -4 }} transition={{ duration: 0.2 }} className="qh-surface rounded-2xl border border-[#d9e2ec] bg-[#f5f8fa] p-6 sm:p-7">
                  <div className="flex items-center gap-3 text-[#102a43]"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#102a43] shadow-sm"><ShieldCheck className="h-6 w-6" /></div><h3 className="font-heading text-xl font-extrabold">Platform administrators</h3></div>
                  <p className="mt-5 text-sm leading-7 text-slate-600">A separate, restricted workspace for verified administrators to oversee platform activity, resolve reports and review audit records. It is not a public sign-up role.</p>
                  <button type="button" onClick={() => setPublicInfoDialog({ kind: 'role', role: 'admin', title: 'Platform administrators', description: 'The administrator workspace is reserved for accounts that have been explicitly verified and authorised by the platform.', steps: ['An authorised administrator signs in with their approved account.', 'The protected admin workspace provides oversight of users, jobs, equipment, payments and complaints.', 'Administrators review reports and platform content using role-restricted controls.', 'Sensitive administrative actions are protected and recorded for audit.'] })} className="qh-interactive mt-5 inline-flex items-center gap-2 rounded-lg border border-[#102a43]/15 bg-white px-3 py-2 text-xs font-extrabold text-[#102a43] hover:bg-slate-100">See admin workflow <ArrowRight className="h-3.5 w-3.5" /></button>
                  <p className="mt-4 text-xs text-slate-500">Access is granted by the platform owner; there is no public admin registration.</p>
                </motion.article>
              </div>
            </div>
          </section>

          <motion.section id="public-features" className="py-14 sm:py-20" initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#138808]">{t('publicNavFeatures')}</p><h2 className="mt-3 font-heading text-3xl font-black tracking-tight text-[#102a43] sm:text-4xl">{t('publicFeaturesTitle')}</h2></div><p className="max-w-xl text-sm leading-7 text-slate-500">{t('publicFeaturesBody')}</p></div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {[
                  { icon: Search, label: t('publicFeatureJobs'), description: 'Find work opportunities that match your skills and preferred area.', steps: ['Browse available job listings and read the work details.', 'Check the location, wage, dates and required skills.', 'Apply and follow the status of your application.'] },
                  { icon: Users, label: t('publicFeatureProfiles'), description: 'Worker profiles help job hirers understand a worker’s skills and experience before choosing who to contact or assign.', steps: ['Workers add relevant skills, work category, experience and preferred work area.', 'Employers review profile information to assess suitability for a job.', 'Private account and payment details are kept separate from public profile information.'] },
                  { icon: ClipboardList, label: t('publicFeatureWorkforce'), description: 'Employers can organise people and assignments around the work they have posted.', steps: ['Review applicants and identify suitable workers.', 'Confirm who is assigned to each job.', 'Keep assignment and completion information together.'] },
                  { icon: CalendarDays, label: t('publicFeatureAttendance'), description: 'Keep a clearer record of attendance for assigned work.', steps: ['Open the relevant work assignment.', 'Record attendance against the assigned work.', 'Review attendance information when confirming completed work.'] },
                  { icon: Wallet, label: t('publicFeatureWages'), description: 'Keep wage and payment records connected to completed assignments.', steps: ['Review the agreed wage for the assignment.', 'Record payment information when work is completed.', 'Workers can refer to their wage and payment history.'] },
                  { icon: Tractor, label: t('publicFeatureEquipment'), description: 'Discover and coordinate access to listed agricultural equipment.', steps: ['Browse equipment listings and details.', 'Review rental terms, location and availability information.', 'Send or manage an equipment rental inquiry.'] },
                ].map(({ icon: Icon, label, description, steps }, index) => (
                  <motion.button key={label} type="button" initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: prefersReducedMotion ? 0 : 0.3, delay: prefersReducedMotion ? 0 : index * 0.045 }} whileHover={prefersReducedMotion ? undefined : { y: -3 }} onClick={() => setPublicInfoDialog({ kind: 'feature', title: label, description, steps })} aria-label={`Learn about ${label}`} className="qh-surface group flex min-h-[148px] flex-col items-center justify-center gap-2 rounded-2xl bg-white p-4 text-center transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138808]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef8f4] text-[#137348]"><Icon className="h-5 w-5" /></div>
                    <span className="text-xs font-bold leading-snug text-slate-700 sm:text-sm">{label}</span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#137348]">Learn more <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" /></span>
                  </motion.button>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#d9e2ec] bg-[#f5f8fa] px-4 py-4 sm:px-5"><Smartphone className="h-6 w-6 shrink-0 text-[#138808]" /><p className="text-sm leading-relaxed text-slate-600">{t('publicMobileAndLanguage')}</p></div>
            </div>
          </motion.section>

          <section className="bg-[#102a43] py-12 sm:py-16">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
              <div className="max-w-2xl"><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#f5b36d]">QuickHire</p><h2 className="mt-2 font-heading text-2xl font-black text-white sm:text-3xl">{t('publicHeroTitle')}</h2><p className="mt-3 text-sm leading-relaxed text-slate-300">{t('publicAuthDialogIntro')}</p></div>
              <div className="flex w-full flex-wrap gap-3 md:w-auto"><button type="button" aria-label={`${t('authRegisterTab')} — QuickHire`} onClick={() => openPublicAuth(true)} className="qh-interactive rounded-xl bg-[#f28c28] px-5 py-3 font-bold text-[#102a43] hover:bg-[#ffad58]">{t('authRegisterTab')}</button><button type="button" aria-label={`${t('authLoginTab')} — QuickHire`} onClick={() => openPublicAuth(false)} className="qh-interactive rounded-xl border border-white/30 px-5 py-3 font-bold text-white hover:bg-white/10">{t('authLoginTab')}</button></div>
            </div>
          </section>



          <section id="public-faq" className="bg-[#f5f8fa] py-14 sm:py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#138808]">QuickHire</p>
                <h2 className="mt-2 font-heading text-2xl font-black text-[#102a43] sm:text-3xl">{t('publicFaqTitle')}</h2>
              </div>
              <div className="mt-8 space-y-3">
                {[
                  { question: t('publicFaqWho'), answer: t('publicFaqWhoAnswer') },
                  { question: t('publicFaqWorker'), answer: t('publicFaqWorkerAnswer') },
                  { question: t('publicFaqEmployer'), answer: t('publicFaqEmployerAnswer') },
                  { question: t('publicFaqTrust'), answer: t('publicFaqTrustAnswer') },
                ].map(({ question, answer }) => (
                  <details key={question} className="qh-surface group rounded-xl bg-white px-5 py-4 sm:px-6">
                    <summary className="cursor-pointer list-none pr-6 font-bold text-[#102a43] marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#138808]">
                      {question}
                    </summary>
                    <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section id="public-safety" className="border-y border-[#d9e2ec] bg-white py-14 sm:py-16">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
              <div className="rounded-2xl border border-[#d9e2ec] bg-[#f5f8fa] p-6 sm:p-8"><div className="flex items-center gap-3"><ShieldCheck className="h-7 w-7 text-[#138808]" /><h2 className="font-heading text-2xl font-black text-[#102a43]">{t('publicSafetyTitle')}</h2></div><p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">{t('publicFraudBody')}</p><p className="mt-3 text-sm font-semibold leading-7 text-slate-700">{t('publicWomenSafetyBody')}</p><p className="mt-4 text-xs leading-relaxed text-slate-500">{t('publicEmergencyNote')}</p><a href="https://www.india.gov.in/directory/helpline" target="_blank" rel="noreferrer" className="qh-interactive mt-5 inline-flex text-sm font-bold text-[#137348] underline underline-offset-4">{t('publicHelplineDirectory')}</a></div>
              <div className="qh-surface flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-8"><div><div className="flex items-center gap-3 text-[#102a43]"><Headphones className="h-6 w-6 text-[#f28c28]" /><h3 className="font-heading text-xl font-extrabold">{t('publicContactTitle')}</h3></div><p className="mt-4 text-sm leading-7 text-slate-600">{t('publicContactBody')}</p></div><p className="mt-6 border-t border-[#d9e2ec] pt-4 text-xs leading-relaxed text-slate-500">{t('publicDisclaimer')}</p></div>
            </div>
          </section>
        </main>

        <footer id="public-contact" className="bg-[#102a43] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div><div className="flex items-center gap-3"><img src="/quickhire-logo.svg" alt="" className="h-10 w-10 rounded-lg object-cover" /><span className="font-heading text-xl font-black">Quick<span className="text-[#f28c28]">Hire</span></span></div><p className="mt-1 text-xs text-slate-300">{t('appTagline')}</p></div>
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-200"><a href="#public-about">{t('publicNavAbout')}</a><a href="#public-features">{t('publicNavFeatures')}</a><a href="#public-faq">{t('publicNavFaq')}</a><a href="#public-safety">{t('publicNavSafety')}</a><a href="#public-contact">{t('publicNavContact')}</a></nav>
            <p className="max-w-sm text-[11px] leading-relaxed text-slate-300">{t('publicDisclaimer')}</p>
          </div>
          <div className="border-t border-white/15 py-3 text-center text-[11px] text-slate-400">© {new Date().getFullYear()} QuickHire · {t('allRightsReserved')}</div>
        </footer>

        <div className="fixed bottom-4 right-4 z-30"><VoiceAssistanceToggle currentLang={currentLang} /></div>
        <AccessibleVoiceBar activeTab="authGate" currentLang={currentLang} />

        <AnimatePresence>
          {publicInfoDialog && (
            <div className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-5" role="presentation">
              <motion.button type="button" aria-label="Close information panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPublicInfoDialog(null)} className="absolute inset-0 bg-[#102a43]/45 backdrop-blur-[2px]" />
              <motion.section role="dialog" aria-modal="true" aria-labelledby="public-info-title" initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} className="relative z-10 w-full max-w-md max-h-[82vh] overflow-y-auto rounded-2xl border border-[#d9e2ec] bg-white p-5 sm:p-6 shadow-2xl">
                <div className="flex items-start justify-between gap-4">
                  <div><p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#138808]">{publicInfoDialog.kind === 'role' ? 'Role walkthrough' : 'Feature guide'}</p><h2 id="public-info-title" className="mt-1 font-heading text-xl font-black text-[#102a43] sm:text-2xl">{publicInfoDialog.title}</h2></div>
                  <button type="button" onClick={() => setPublicInfoDialog(null)} aria-label="Close" className="shrink-0 rounded-lg p-2 text-slate-500 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[#138808]"><X className="h-5 w-5" /></button>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{publicInfoDialog.description}</p>
                <div className="mt-5 rounded-xl border border-[#d9e2ec] bg-[#f7faf8] p-4">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#137348]">{publicInfoDialog.kind === 'role' ? 'How this role works' : 'What you can do'}</p>
                  <ol className="mt-3 space-y-3">
                    {publicInfoDialog.steps.map((step, index) => <li key={step} className="flex items-start gap-3 text-sm leading-5 text-slate-700"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#138808] text-[11px] font-black text-white">{index + 1}</span><span>{step}</span></li>)}
                  </ol>
                </div>
                <div className="mt-5 flex flex-wrap justify-end gap-2">
                  {publicInfoDialog.role === 'worker' || publicInfoDialog.role === 'employer' ? (
                    <button type="button" onClick={() => { setSelectedRole(publicInfoDialog.role as 'worker' | 'employer'); setPublicInfoDialog(null); openPublicAuth(true); }} className="inline-flex items-center gap-2 rounded-xl bg-[#102a43] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#183b56]">{t('authRegisterTab')} <ArrowRight className="h-3.5 w-3.5" /></button>
                  ) : null}
                  <button type="button" onClick={() => setPublicInfoDialog(null)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50">Close</button>
                </div>
              </motion.section>
            </div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isPublicAuthOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5" role="presentation">
              <motion.button type="button" aria-label="Close authentication dialog" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closePublicAuth} className="absolute inset-0 bg-[#102a43]/55 backdrop-blur-[2px]" />
              <motion.section role="dialog" aria-modal="true" aria-labelledby="public-auth-title" initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} className="relative z-10 w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl border border-[#d9e2ec] bg-white p-5 sm:p-7 shadow-2xl">
                <button type="button" onClick={closePublicAuth} aria-label="Close" className="absolute right-4 top-4 rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X className="h-5 w-5" /></button>
                <div className="mb-5 pr-10"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#138808]">QuickHire</p><h2 id="public-auth-title" className="mt-1 font-heading text-2xl font-black text-[#102a43]">{isSignUp ? t('authRegisterTab') : t('authLoginTab')}</h2><p className="mt-1 text-sm text-slate-500">{t('publicAuthDialogIntro')}</p></div>
                {formContent}
              </motion.section>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // ================= RENDER B: MODAL AUTHENTICATION DIALOG =================
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 overflow-y-auto max-h-[92vh] border border-slate-200"
          >
            {onClose && (
              <button
                onClick={handleClose}
                className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
              >
                ✕
              </button>
            )}

            <div className="flex items-center justify-between mb-2 pr-8">
              <h2 className="font-heading font-extrabold text-2xl text-slate-900">
                {authType === 'email'
                  ? isSignUp
                    ? t('createAccountTitle')
                    : t('signInTitle')
                  : step === 'request'
                  ? t('loginWithMobile')
                  : t('enterOtp')}
              </h2>
              <VoiceSpeakerButton
                text={
                  authType === 'email'
                    ? isSignUp
                      ? `${t('createAccountTitle')}. ${t('registerWithEmailDesc')}`
                      : `${t('signInTitle')}. ${t('signInWithEmailDesc')}`
                    : step === 'request'
                    ? phonePrompt
                    : otpPrompt
                }
                lang={currentLang}
                label="Listen to instructions"
              />
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mb-5">
              {authType === 'email'
                ? isSignUp
                  ? t('registerWithEmailDesc')
                  : t('signInWithEmailDesc')
                : step === 'request'
                ? t('otpSendDesc')
                : `${t('codeSentTo')} ${countryCode} ******${phone.replace(/\D/g, '').slice(-4)}`}
            </p>

            {formContent}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}