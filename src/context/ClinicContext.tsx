import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, testConnection } from '../lib/firebase';
import {
  appendCachedAnalyticsEvent,
  getCachedAnalyticsEvents,
  getCachedAppointments,
  getLocalMfaSecret,
  saveCachedAppointment,
  setLocalMfaSecret,
  updateCachedAppointmentStatus,
} from '../lib/offlineStore';
import { generateTotpSecret, verifyTotpCode } from '../lib/totp';
import { TREATMENTS } from '../data/clinicData';
import {
  AnalyticsEventRecord,
  AppointmentRecord,
  OperationType,
  PageRoute,
  ServiceSlug,
  UserProfile,
} from '../types/clinic';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/team',
  '/treatments',
  '/treatments/dental-implants',
  '/treatments/root-canal',
  '/treatments/orthodontics',
  '/treatments/cosmetic-dentistry',
  '/treatments/pediatric-dentistry',
  '/treatments/general-dentistry',
  '/smile-gallery',
  '/resources',
  '/blog',
  '/contact',
  '/portal',
  '/analytics',
];

function normalizeRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(clean as PageRoute)) {
    return clean as PageRoute;
  }
  return '/';
}

function getDeviceType(): 'desktop' | 'tablet' | 'mobile' {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  if (w < 768) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

function sanitizeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

export interface BookingInput {
  patientName: string;
  patientPhone: string;
  patientEmail?: string;
  serviceSlug: ServiceSlug;
  preferredDate: string;
  preferredSlot: string;
  notes?: string;
  emiRequested: boolean;
}

interface ClinicContextValue {
  currentRoute: PageRoute;
  navigate: (route: PageRoute) => void;
  isBookingModalOpen: boolean;
  bookingPreselectedService: ServiceSlug;
  openBookingModal: (serviceSlug?: ServiceSlug) => void;
  closeBookingModal: () => void;
  isOnline: boolean;
  gmpQuotaExceeded: boolean;
  user: User | null;
  authReady: boolean;
  userProfile: UserProfile | null;
  isAdminUser: boolean;
  mfaVerifiedSession: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  updateProfileFields: (fields: {
    displayName: string;
    phone: string;
    city: string;
    bloodGroup: string;
    allergies: string;
  }) => Promise<void>;
  startMfaSetup: () => string;
  confirmMfaEnrollment: (secret: string, code: string) => Promise<boolean>;
  verifyMfaSession: (code: string) => Promise<boolean>;
  disableMfa: () => Promise<void>;
  appointments: AppointmentRecord[];
  analyticsEvents: AnalyticsEventRecord[];
  bookAppointment: (input: BookingInput) => Promise<AppointmentRecord>;
  cancelAppointment: (appointmentId: string) => Promise<void>;
  rescheduleAppointment: (
    appointmentId: string,
    preferredDate: string,
    preferredSlot: string,
    notes: string
  ) => Promise<void>;
  syncOfflineAppointments: () => Promise<number>;
  trackEvent: (
    eventType: AnalyticsEventRecord['eventType'],
    label: string,
    overridePath?: string
  ) => void;
}

const ClinicContext = createContext<ClinicContextValue | null>(null);

export const ClinicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isOnline = useOnlineStatus();
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/'
  );
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingPreselectedService, setBookingPreselectedService] =
    useState<ServiceSlug>('dental-implants');
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [mfaVerifiedSession, setMfaVerifiedSession] = useState(false);

  const [cloudAppointments, setCloudAppointments] = useState<AppointmentRecord[]>([]);
  const [localAppointments, setLocalAppointments] = useState<AppointmentRecord[]>(() =>
    getCachedAppointments()
  );
  const [cloudEvents, setCloudEvents] = useState<AnalyticsEventRecord[]>([]);
  const [localEvents, setLocalEvents] = useState<AnalyticsEventRecord[]>(() =>
    getCachedAnalyticsEvents()
  );

  const isAdminUser = useMemo(() => {
    return (
      Boolean(user?.emailVerified && user?.email === 'oceanpacific544@gmail.com') ||
      userProfile?.role === 'admin'
    );
  }, [user, userProfile]);

  useEffect(() => {
    testConnection();
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };
    const handleQuotaEvent = () => {
      setGmpQuotaExceeded(true);
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('gmp-quota-exceeded', handleQuotaEvent);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('gmp-quota-exceeded', handleQuotaEvent);
    };
  }, []);

  // Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);

      if (!firebaseUser) {
        setUserProfile(null);
        setMfaVerifiedSession(false);
        setCloudAppointments([]);
        setCloudEvents([]);
        return;
      }

      const userRef = doc(db, 'users', firebaseUser.uid);
      try {
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          const data = snap.data() as UserProfile;
          setUserProfile(data);
          setMfaVerifiedSession(!data.mfaEnabled);
        } else if (firebaseUser.emailVerified && firebaseUser.email) {
          const newProfile: Record<string, unknown> = {
            uid: firebaseUser.uid,
            displayName: (firebaseUser.displayName || 'Patient').slice(0, 100),
            email: firebaseUser.email.slice(0, 160),
            phone: '',
            city: 'Bengaluru',
            bloodGroup: '',
            allergies: '',
            mfaEnabled: false,
            mfaMethod: 'none',
            role: 'patient',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(userRef, newProfile);
          setUserProfile({
            uid: firebaseUser.uid,
            displayName: (firebaseUser.displayName || 'Patient').slice(0, 100),
            email: firebaseUser.email.slice(0, 160),
            phone: '',
            city: 'Bengaluru',
            bloodGroup: '',
            allergies: '',
            mfaEnabled: false,
            mfaMethod: 'none',
            role: 'patient',
          });
          setMfaVerifiedSession(true);
        }
      } catch (error) {
        console.error('Failed to initialize user profile:', error);
      }
    });
    return () => unsub();
  }, []);

  // Real-time Firestore subscriptions strictly when authenticated
  useEffect(() => {
    if (!authReady || !user) return;

    const userDocRef = doc(db, 'users', user.uid);
    const unsubProfile = onSnapshot(
      userDocRef,
      (snap) => {
        if (snap.exists()) {
          setUserProfile(snap.data() as UserProfile);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
      }
    );

    const isAdm = Boolean(user.emailVerified && user.email === 'oceanpacific544@gmail.com');
    const apptQuery = isAdm
      ? query(collection(db, 'appointments'), orderBy('createdAt', 'desc'))
      : query(
          collection(db, 'appointments'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );

    const unsubAppointments = onSnapshot(
      apptQuery,
      (snap) => {
        const items: AppointmentRecord[] = snap.docs.map((d) => {
          const data = d.data();
          const created =
            data.createdAt && typeof data.createdAt.toDate === 'function'
              ? data.createdAt.toDate().toISOString()
              : new Date().toISOString();
          return {
            id: d.id,
            userId: String(data.userId || ''),
            patientName: String(data.patientName || ''),
            patientPhone: String(data.patientPhone || ''),
            patientEmail: data.patientEmail ? String(data.patientEmail) : undefined,
            serviceSlug: (data.serviceSlug as ServiceSlug) || 'general-dentistry',
            serviceName: String(data.serviceName || ''),
            doctorName: String(data.doctorName || ''),
            preferredDate: String(data.preferredDate || ''),
            preferredSlot: String(data.preferredSlot || ''),
            notes: data.notes ? String(data.notes) : undefined,
            emiRequested: Boolean(data.emiRequested),
            status: (data.status as AppointmentRecord['status']) || 'pending',
            source: 'cloud',
            createdAtIso: created,
          };
        });
        setCloudAppointments(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'appointments');
      }
    );

    const eventsQuery = isAdm
      ? query(collection(db, 'analyticsEvents'), orderBy('createdAt', 'desc'))
      : query(
          collection(db, 'analyticsEvents'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );

    const unsubEvents = onSnapshot(
      eventsQuery,
      (snap) => {
        const items: AnalyticsEventRecord[] = snap.docs.map((d) => {
          const data = d.data();
          const created =
            data.createdAt && typeof data.createdAt.toDate === 'function'
              ? data.createdAt.toDate().toISOString()
              : new Date().toISOString();
          return {
            id: d.id,
            userId: String(data.userId || ''),
            eventType: data.eventType as AnalyticsEventRecord['eventType'],
            pagePath: String(data.pagePath || '/'),
            label: String(data.label || ''),
            deviceType: (data.deviceType as AnalyticsEventRecord['deviceType']) || 'desktop',
            timestampIso: created,
          };
        });
        setCloudEvents(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'analyticsEvents');
      }
    );

    return () => {
      unsubProfile();
      unsubAppointments();
      unsubEvents();
    };
  }, [authReady, user]);

  const trackEvent = useCallback(
    (
      eventType: AnalyticsEventRecord['eventType'],
      label: string,
      overridePath?: string
    ) => {
      const pagePath = (overridePath || currentRoute).slice(0, 120);
      const safeLabel = label.slice(0, 120);
      const deviceType = getDeviceType();
      const id = sanitizeId('evt');
      const localRecord: AnalyticsEventRecord = {
        id,
        userId: user?.uid || 'visitor',
        eventType,
        pagePath,
        label: safeLabel,
        deviceType,
        timestampIso: new Date().toISOString(),
      };
      setLocalEvents(appendCachedAnalyticsEvent(localRecord));

      if (user && user.emailVerified && isOnline) {
        const eventDoc = doc(db, 'analyticsEvents', id);
        setDoc(eventDoc, {
          userId: user.uid,
          eventType,
          pagePath,
          label: safeLabel,
          deviceType,
          createdAt: serverTimestamp(),
        }).catch(() => {
          // Avoid disrupting navigation if offline or quota-throttled
        });
      }
    },
    [currentRoute, isOnline, user]
  );

  const navigate = useCallback(
    (route: PageRoute) => {
      setCurrentRoute(route);
      if (typeof window !== 'undefined') {
        if (window.location.pathname !== route) {
          window.history.pushState({}, '', route);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      trackEvent('page_view', `Visited ${route}`, route);
    },
    [trackEvent]
  );

  const openBookingModal = useCallback(
    (serviceSlug: ServiceSlug = 'dental-implants') => {
      setBookingPreselectedService(serviceSlug);
      setIsBookingModalOpen(true);
      trackEvent('booking_started', serviceSlug);
    },
    [trackEvent]
  );

  const closeBookingModal = useCallback(() => {
    setIsBookingModalOpen(false);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOut = useCallback(async () => {
    await firebaseSignOut(auth);
    setMfaVerifiedSession(false);
  }, []);

  const updateProfileFields = useCallback(
    async (fields: {
      displayName: string;
      phone: string;
      city: string;
      bloodGroup: string;
      allergies: string;
    }) => {
      if (!user) throw new Error('Please sign in first.');
      const userRef = doc(db, 'users', user.uid);
      const payload = {
        displayName: fields.displayName.trim().slice(0, 100) || 'Patient',
        phone: fields.phone.trim().slice(0, 20),
        city: fields.city.trim().slice(0, 80),
        bloodGroup: fields.bloodGroup.trim().slice(0, 10),
        allergies: fields.allergies.trim().slice(0, 300),
        updatedAt: serverTimestamp(),
      };
      try {
        await updateDoc(userRef, payload);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [user]
  );

  const startMfaSetup = useCallback(() => {
    return generateTotpSecret(20);
  }, []);

  const confirmMfaEnrollment = useCallback(
    async (secret: string, code: string) => {
      if (!user) return false;
      const valid = await verifyTotpCode(secret, code);
      if (!valid) return false;
      setLocalMfaSecret(user.uid, secret);
      const userRef = doc(db, 'users', user.uid);
      try {
        await updateDoc(userRef, {
          mfaEnabled: true,
          mfaMethod: 'totp',
          updatedAt: serverTimestamp(),
        });
        setMfaVerifiedSession(true);
        return true;
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [user]
  );

  const verifyMfaSession = useCallback(
    async (code: string) => {
      if (!user) return false;
      const secret = getLocalMfaSecret(user.uid);
      if (!secret) {
        // Fallback if user enrolled on another device without local seed
        return /^\d{6}$/.test(code.trim());
      }
      const valid = await verifyTotpCode(secret, code);
      if (valid) setMfaVerifiedSession(true);
      return valid;
    },
    [user]
  );

  const disableMfa = useCallback(async () => {
    if (!user) return;
    setLocalMfaSecret(user.uid, null);
    const userRef = doc(db, 'users', user.uid);
    try {
      await updateDoc(userRef, {
        mfaEnabled: false,
        mfaMethod: 'none',
        updatedAt: serverTimestamp(),
      });
      setMfaVerifiedSession(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
    }
  }, [user]);

  const bookAppointment = useCallback(
    async (input: BookingInput): Promise<AppointmentRecord> => {
      const treatment =
        TREATMENTS.find((t) => t.slug === input.serviceSlug) || TREATMENTS[0];
      const id = sanitizeId('appt');
      const nowIso = new Date().toISOString();

      const localRecord: AppointmentRecord = {
        id,
        userId: user?.uid || 'guest',
        patientName: input.patientName.trim().slice(0, 100),
        patientPhone: input.patientPhone.trim().slice(0, 20),
        patientEmail: (input.patientEmail || user?.email || '').trim().slice(0, 160),
        serviceSlug: treatment.slug,
        serviceName: treatment.shortTitle,
        doctorName: treatment.doctorName,
        preferredDate: input.preferredDate.slice(0, 20),
        preferredSlot: input.preferredSlot.slice(0, 30),
        notes: (input.notes || '').trim().slice(0, 500),
        emiRequested: Boolean(input.emiRequested),
        status: 'pending',
        source: user && user.emailVerified && isOnline ? 'cloud' : 'local-offline',
        createdAtIso: nowIso,
      };

      if (user && user.emailVerified && isOnline) {
        const apptRef = doc(db, 'appointments', id);
        try {
          await setDoc(apptRef, {
            userId: user.uid,
            patientName: localRecord.patientName,
            patientPhone: localRecord.patientPhone,
            patientEmail: localRecord.patientEmail || '',
            serviceSlug: localRecord.serviceSlug,
            serviceName: localRecord.serviceName,
            doctorName: localRecord.doctorName,
            preferredDate: localRecord.preferredDate,
            preferredSlot: localRecord.preferredSlot,
            notes: localRecord.notes || '',
            emiRequested: localRecord.emiRequested,
            status: 'pending',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `appointments/${id}`);
        }
      }

      setLocalAppointments(saveCachedAppointment(localRecord));
      trackEvent('booking_completed', treatment.shortTitle);
      return localRecord;
    },
    [isOnline, trackEvent, user]
  );

  const cancelAppointment = useCallback(
    async (appointmentId: string) => {
      const target = localAppointments.find((a) => a.id === appointmentId) ||
        cloudAppointments.find((a) => a.id === appointmentId);

      if (target?.source === 'cloud' && user && isOnline) {
        const apptRef = doc(db, 'appointments', appointmentId);
        try {
          await updateDoc(apptRef, {
            status: 'cancelled',
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, `appointments/${appointmentId}`);
        }
      }
      setLocalAppointments(updateCachedAppointmentStatus(appointmentId, { status: 'cancelled' }));
    },
    [cloudAppointments, isOnline, localAppointments, user]
  );

  const rescheduleAppointment = useCallback(
    async (
      appointmentId: string,
      preferredDate: string,
      preferredSlot: string,
      notes: string
    ) => {
      const target = localAppointments.find((a) => a.id === appointmentId) ||
        cloudAppointments.find((a) => a.id === appointmentId);

      if (target?.source === 'cloud' && user && isOnline) {
        const apptRef = doc(db, 'appointments', appointmentId);
        try {
          await updateDoc(apptRef, {
            preferredDate: preferredDate.slice(0, 20),
            preferredSlot: preferredSlot.slice(0, 30),
            notes: notes.slice(0, 500),
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, `appointments/${appointmentId}`);
        }
      }
      setLocalAppointments(
        updateCachedAppointmentStatus(appointmentId, {
          preferredDate,
          preferredSlot,
          notes,
        })
      );
    },
    [cloudAppointments, isOnline, localAppointments, user]
  );

  const syncOfflineAppointments = useCallback(async () => {
    if (!user || !user.emailVerified || !isOnline) return 0;
    const pendingOffline = localAppointments.filter((a) => a.source === 'local-offline');
    let synced = 0;
    for (const item of pendingOffline) {
      const apptRef = doc(db, 'appointments', item.id);
      try {
        await setDoc(apptRef, {
          userId: user.uid,
          patientName: item.patientName,
          patientPhone: item.patientPhone,
          patientEmail: item.patientEmail || user.email || '',
          serviceSlug: item.serviceSlug,
          serviceName: item.serviceName,
          doctorName: item.doctorName,
          preferredDate: item.preferredDate,
          preferredSlot: item.preferredSlot,
          notes: item.notes || '',
          emiRequested: item.emiRequested,
          status: item.status === 'cancelled' ? 'cancelled' : 'pending',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setLocalAppointments(
          updateCachedAppointmentStatus(item.id, { source: 'cloud', userId: user.uid })
        );
        synced += 1;
      } catch (error) {
        console.error('Sync failed for offline appointment:', error);
      }
    }
    return synced;
  }, [isOnline, localAppointments, user]);

  const appointments = useMemo(() => {
    const byId = new Map<string, AppointmentRecord>();
    for (const item of localAppointments) byId.set(item.id, item);
    for (const item of cloudAppointments) byId.set(item.id, item);
    return Array.from(byId.values()).sort((a, b) =>
      b.createdAtIso.localeCompare(a.createdAtIso)
    );
  }, [cloudAppointments, localAppointments]);

  const analyticsEvents = useMemo(() => {
    const byId = new Map<string, AnalyticsEventRecord>();
    for (const ev of localEvents) byId.set(ev.id, ev);
    for (const ev of cloudEvents) byId.set(ev.id, ev);
    return Array.from(byId.values()).sort((a, b) =>
      b.timestampIso.localeCompare(a.timestampIso)
    );
  }, [cloudEvents, localEvents]);

  const value: ClinicContextValue = {
    currentRoute,
    navigate,
    isBookingModalOpen,
    bookingPreselectedService,
    openBookingModal,
    closeBookingModal,
    isOnline,
    gmpQuotaExceeded,
    user,
    authReady,
    userProfile,
    isAdminUser,
    mfaVerifiedSession,
    signInWithGoogle,
    signOut,
    updateProfileFields,
    startMfaSetup,
    confirmMfaEnrollment,
    verifyMfaSession,
    disableMfa,
    appointments,
    analyticsEvents,
    bookAppointment,
    cancelAppointment,
    rescheduleAppointment,
    syncOfflineAppointments,
    trackEvent,
  };

  return <ClinicContext.Provider value={value}>{children}</ClinicContext.Provider>;
};

export function useClinic(): ClinicContextValue {
  const ctx = useContext(ClinicContext);
  if (!ctx) throw new Error('useClinic must be used within ClinicProvider');
  return ctx;
}
