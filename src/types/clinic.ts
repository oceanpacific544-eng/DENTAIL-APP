export type PageRoute =
  | '/'
  | '/about'
  | '/team'
  | '/treatments'
  | '/treatments/dental-implants'
  | '/treatments/root-canal'
  | '/treatments/orthodontics'
  | '/treatments/cosmetic-dentistry'
  | '/treatments/pediatric-dentistry'
  | '/treatments/general-dentistry'
  | '/smile-gallery'
  | '/resources'
  | '/blog'
  | '/contact'
  | '/portal'
  | '/analytics';

export type ServiceSlug =
  | 'dental-implants'
  | 'root-canal'
  | 'orthodontics'
  | 'cosmetic-dentistry'
  | 'pediatric-dentistry'
  | 'general-dentistry';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export interface TreatmentStep {
  step: string;
  title: string;
  description: string;
  duration: string;
}

export interface ComparisonRow {
  feature: string;
  values: string[];
}

export interface TreatmentDetail {
  slug: ServiceSlug;
  route: PageRoute;
  category: 'Restorative & Implants' | 'Endodontics' | 'Orthodontics' | 'Cosmetic' | 'Pediatric' | 'Preventive';
  shortTitle: string;
  title: string;
  subtitle: string;
  doctorName: string;
  startingPriceInr: number;
  priceRangeInr: string;
  emiAvailable: boolean;
  emiMonthlyInr?: number;
  durationSummary: string;
  summary: string;
  heroImage: string;
  heroImageAlt: string;
  benefits: string[];
  procedures: TreatmentStep[];
  recoveryTimeline: { phase: string; guidance: string }[];
  postCareChecklist: string[];
  comparisonTable?: {
    headers: string[];
    rows: ComparisonRow[];
  };
  highlightBox?: {
    title: string;
    points: { label: string; detail: string }[];
  };
}

export interface DoctorProfile {
  id: string;
  name: string;
  credentials: string;
  role: string;
  specialtyGroup: 'Prosthodontics' | 'Endodontics' | 'Orthodontics' | 'Implantology' | 'Pediatric';
  registrationNo: string;
  experienceYears: number;
  specialties: string[];
  education: string;
  educationHighlights: string[];
  clinicalFocusDetails: { area: string; detail: string }[];
  awards: string[];
  bio: string;
  consultationDays: string;
  languages: string[];
  serviceSlug: ServiceSlug;
  treatmentRoute: PageRoute;
}

export interface Testimonial {
  id: string;
  patientName: string;
  neighbourhood: string;
  treatment: string;
  rating: number;
  visitMonth: string;
  beforeIssue: string;
  outcomeQuote: string;
}

export interface SmileCase {
  id: string;
  category: 'Aligners' | 'Veneers' | 'Whitening' | 'Implants';
  title: string;
  patientFirstName: string;
  duration: string;
  treatmentUsed: string;
  clinicalSummary: string;
  beforeLabel: string;
  afterLabel: string;
  beforeFilter: string;
  afterFilter: string;
  imageSrc: string;
  beforeIssueDetail: string;
  afterResultDetail: string;
}

export interface FaqItem {
  id: string;
  category: 'Costs & 0% EMI' | 'Pain & Comfort' | 'Treatments' | 'Hygiene & Safety';
  question: string;
  answer: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  category: 'Oral Hygiene' | 'Clear Aligners' | 'Root Canal Care';
  title: string;
  excerpt: string;
  author: string;
  publishedDate: string;
  readTime: string;
  imageSrc: string;
  imageAlt: string;
  sections: { heading: string; body: string }[];
  keyTakeaways: string[];
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  phone?: string;
  city?: string;
  bloodGroup?: string;
  allergies?: string;
  mfaEnabled: boolean;
  mfaMethod: 'none' | 'totp';
  role: 'patient' | 'admin';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AppointmentRecord {
  id: string;
  userId: string;
  patientName: string;
  patientPhone: string;
  patientEmail?: string;
  serviceSlug: ServiceSlug;
  serviceName: string;
  doctorName: string;
  preferredDate: string;
  preferredSlot: string;
  notes?: string;
  emiRequested: boolean;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  source: 'cloud' | 'local-offline';
  createdAtIso: string;
}

export interface AnalyticsEventRecord {
  id: string;
  userId: string;
  eventType: 'page_view' | 'cta_click' | 'booking_started' | 'booking_completed' | 'gallery_compare' | 'blog_read';
  pagePath: string;
  label: string;
  deviceType: 'desktop' | 'tablet' | 'mobile';
  timestampIso: string;
}
