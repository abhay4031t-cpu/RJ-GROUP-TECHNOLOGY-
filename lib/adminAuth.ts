export interface AdminSession {
  email: string;
  token: string;
  loginAt: number;
  expiresAt: number;
}

const ADMIN_SESSION_STORAGE_KEY = 'rj_group_admin_session';

export function getAdminSession(): AdminSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(ADMIN_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const session: AdminSession = JSON.parse(raw);
    if (session.expiresAt && Date.now() > session.expiresAt) {
      sessionStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export function isAdminAuthenticated(): boolean {
  return getAdminSession() !== null;
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  field?: 'email' | 'password';
}

export function validateAdminCredentials(email: string, password: string): ValidationResult {
  const trimmedEmail = email.trim();
  const trimmedPass = password.trim();

  if (!trimmedEmail) {
    return {
      isValid: false,
      error: 'Please enter your administrator email address.',
      field: 'email',
    };
  }

  // Basic email pattern validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    return {
      isValid: false,
      error: 'Please enter a valid email address (e.g. admin@rjgrouptech.com).',
      field: 'email',
    };
  }

  if (!trimmedPass) {
    return {
      isValid: false,
      error: 'Please enter your administrator password.',
      field: 'password',
    };
  }

  if (trimmedPass.length < 6) {
    return {
      isValid: false,
      error: 'Password must be at least 6 characters.',
      field: 'password',
    };
  }

  return { isValid: true };
}

export async function loginAdmin(email: string, password: string): Promise<{ success: boolean; error?: string }> {
  const validation = validateAdminCredentials(email, password);
  if (!validation.isValid) {
    return { success: false, error: validation.error };
  }

  try {
    // Generate an authenticated administrator session
    const session: AdminSession = {
      email: email.trim().toLowerCase(),
      token: `rj_adm_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      loginAt: Date.now(),
      expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24-hour session
    };

    if (typeof window !== 'undefined') {
      sessionStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(session));
      window.dispatchEvent(new Event('admin-auth-changed'));
    }

    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: 'An unexpected authentication error occurred. Please try again.',
    };
  }
}

export function logoutAdmin(): void {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
    window.dispatchEvent(new Event('admin-auth-changed'));
  }
}
