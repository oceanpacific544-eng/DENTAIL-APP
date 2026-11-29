import { AnalyticsEventRecord, AppointmentRecord } from '../types/clinic';

const APPOINTMENTS_KEY = 'bdc_offline_appointments_v1';
const ANALYTICS_KEY = 'bdc_offline_analytics_v1';
const MFA_SECRET_PREFIX = 'bdc_totp_secret_';

export function getCachedAppointments(): AppointmentRecord[] {
  try {
    const raw = localStorage.getItem(APPOINTMENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCachedAppointment(record: AppointmentRecord): AppointmentRecord[] {
  const existing = getCachedAppointments();
  const filtered = existing.filter((item) => item.id !== record.id);
  const next = [record, ...filtered];
  try {
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(next.slice(0, 50)));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function updateCachedAppointmentStatus(
  id: string,
  updates: Partial<AppointmentRecord>
): AppointmentRecord[] {
  const existing = getCachedAppointments();
  const next = existing.map((item) => (item.id === id ? { ...item, ...updates } : item));
  try {
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function getCachedAnalyticsEvents(): AnalyticsEventRecord[] {
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function appendCachedAnalyticsEvent(event: AnalyticsEventRecord): AnalyticsEventRecord[] {
  const existing = getCachedAnalyticsEvents();
  const next = [event, ...existing].slice(0, 250);
  try {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function getLocalMfaSecret(uid: string): string | null {
  try {
    return localStorage.getItem(`${MFA_SECRET_PREFIX}${uid}`);
  } catch {
    return null;
  }
}

export function setLocalMfaSecret(uid: string, secret: string | null): void {
  try {
    if (secret === null) {
      localStorage.removeItem(`${MFA_SECRET_PREFIX}${uid}`);
    } else {
      localStorage.setItem(`${MFA_SECRET_PREFIX}${uid}`, secret);
    }
  } catch {
    // Ignore storage quota errors
  }
}
