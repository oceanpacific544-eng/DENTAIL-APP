# Security Specification & Payload-First TDD

## 1. Data Invariants
1. **PII Isolation**: Patient profiles (`/users/{userId}`) contain PII (`email`, `phone`, `allergies`, `bloodGroup`) and may only be read or modified by the owning authenticated user (`request.auth.uid == userId`) or a verified clinic admin.
2. **No Self-Assigned Roles**: Users creating `/users/{userId}` MUST supply `role == 'patient'` and may never escalate `role` to `'admin'` on create or update.
3. **Appointment Ownership & State Machine**: Appointments (`/appointments/{appointmentId}`) MUST carry `userId == request.auth.uid` on creation, start with `status == 'pending'`, and block non-admin users from modifying `status` to `'confirmed'` or `'completed'` or updating terminal states (`'completed'` / `'cancelled'`).
4. **Temporal & Key Integrity**: Every document enforces `hasAll` + `hasOnly` key allowlists, strict `.size()` bounds on every string, regex validation on all document IDs (`^[a-zA-Z0-9_\-]+$`), and server-enforced timestamps (`request.time`).
5. **Verified Identity**: All writes require `request.auth != null && request.auth.token.email_verified == true`.
6. **Secure List Queries**: `allow list` on `/appointments` and `/analyticsEvents` enforces `resource.data.userId == request.auth.uid || isAdmin()` without `get()`/`exists()` inside list evaluation.

## 2. Dirty Dozen Adversarial Payloads
1. **Unauthenticated Write**: Creating `/appointments/appt1` with `request.auth == null` -> `PERMISSION_DENIED`.
2. **Unverified Email Spoof**: Creating `/users/u1` with `email_verified: false` -> `PERMISSION_DENIED`.
3. **Self-Admin Privilege Escalation (Create)**: Creating `/users/u1` with `role: 'admin'` -> `PERMISSION_DENIED`.
4. **Self-Admin Privilege Escalation (Update)**: Updating `/users/u1` changing `role` from `'patient'` to `'admin'` -> `PERMISSION_DENIED`.
5. **Shadow / Ghost Field Injection**: Creating `/appointments/appt1` with extra key `isVip: true` -> `PERMISSION_DENIED`.
6. **Cross-User PII Read**: User B reading `/users/userA` -> `PERMISSION_DENIED`.
7. **Blanket Appointment List Scraping**: User B running `collection('appointments')` without `where('userId', '==', userB)` -> `PERMISSION_DENIED`.
8. **Identity Spoofing on Appointment**: User A creating `/appointments/appt1` with `userId: 'userB'` -> `PERMISSION_DENIED`.
9. **State Shortcutting**: Patient updating `/appointments/appt1` to `status: 'confirmed'` -> `PERMISSION_DENIED`.
10. **Terminal State Mutation**: Patient updating `/appointments/appt1` once `status == 'cancelled'` or `'completed'` -> `PERMISSION_DENIED`.
11. **ID Poisoning / Resource Exhaustion**: Writing `/appointments/<200-char-invalid-id>` or `notes` > 500 chars -> `PERMISSION_DENIED`.
12. **Timestamp Forgery**: Creating `/appointments/appt1` with client-forged `createdAt` not equal to `request.time` -> `PERMISSION_DENIED`.
