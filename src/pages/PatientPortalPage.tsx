import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Cloud,
  KeyRound,
  LogOut,
  RefreshCw,
  ShieldCheck,
  UserCheck,
  WifiOff,
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { buildOtpAuthUri, generateTotpCode } from '../lib/totp';
import { getLocalMfaSecret } from '../lib/offlineStore';

export const PatientPortalPage: React.FC = () => {
  const {
    user,
    authReady,
    userProfile,
    mfaVerifiedSession,
    signInWithGoogle,
    signOut,
    updateProfileFields,
    startMfaSetup,
    confirmMfaEnrollment,
    verifyMfaSession,
    disableMfa,
    appointments,
    cancelAppointment,
    rescheduleAppointment,
    syncOfflineAppointments,
    openBookingModal,
    isOnline,
  } = useClinic();

  const [authError, setAuthError] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [bloodGroup, setBloodGroup] = useState('');
  const [allergies, setAllergies] = useState('');
  const [profileSavedMsg, setProfileSavedMsg] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  // MFA Setup & Challenge States
  const [pendingSecret, setPendingSecret] = useState('');
  const [livePreviewCode, setLivePreviewCode] = useState('');
  const [totpInput, setTotpInput] = useState('');
  const [mfaMessage, setMfaMessage] = useState('');
  const [challengeCode, setChallengeCode] = useState('');
  const [challengeError, setChallengeError] = useState('');

  // Reschedule State
  const [editingApptId, setEditingApptId] = useState<string | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleSlot, setRescheduleSlot] = useState('10:00 AM – 11:00 AM');
  const [syncMsg, setSyncMsg] = useState('');

  useEffect(() => {
    if (userProfile) {
      setDisplayName(userProfile.displayName || '');
      setPhone(userProfile.phone || '');
      setCity(userProfile.city || 'Bengaluru');
      setBloodGroup(userProfile.bloodGroup || '');
      setAllergies(userProfile.allergies || '');
    }
  }, [userProfile]);

  useEffect(() => {
    if (!pendingSecret) return;
    let active = true;
    const refreshCode = async () => {
      const code = await generateTotpCode(pendingSecret);
      if (active) setLivePreviewCode(code);
    };
    refreshCode();
    const timer = setInterval(refreshCode, 10000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [pendingSecret]);

  const handleGoogleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to sign in with Google.');
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileSavedMsg('');
    try {
      await updateProfileFields({ displayName, phone, city, bloodGroup, allergies });
      setProfileSavedMsg('Medical profile saved securely to Firestore.');
    } catch (err) {
      setProfileSavedMsg(err instanceof Error ? err.message : 'Could not update profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleBeginMfa = () => {
    const secret = startMfaSetup();
    setPendingSecret(secret);
    setTotpInput('');
    setMfaMessage('');
  };

  const handleConfirmMfa = async (e: React.FormEvent) => {
    e.preventDefault();
    setMfaMessage('');
    const ok = await confirmMfaEnrollment(pendingSecret, totpInput);
    if (ok) {
      setPendingSecret('');
      setTotpInput('');
      setMfaMessage('2-Step TOTP verification is now active on your account.');
    } else {
      setMfaMessage('Invalid 6-digit code. Please verify the current code and try again.');
    }
  };

  const handleMfaChallengeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setChallengeError('');
    const ok = await verifyMfaSession(challengeCode);
    if (!ok) {
      setChallengeError('Verification code did not match. Please enter the current 6-digit TOTP code.');
    }
  };

  const offlineCount = appointments.filter((a) => a.source === 'local-offline').length;

  return (
    <div className="bg-white">
      <section className="bg-[#E6F4F1]/50 border-b border-slate-200/70 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0D9488]">
              Secure Patient Account · Google Sign-In & 2FA
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F2942] mt-1 tracking-tight">
              Patient Portal & Profile Management
            </h1>
          </div>
          {user && (
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-[#0F2942] hover:bg-slate-50 cursor-pointer self-start sm:self-auto"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              Sign Out
            </button>
          )}
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!authReady ? (
            <div className="rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
              Checking patient session...
            </div>
          ) : !user ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-8">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D9488]">
                  <UserCheck className="w-4 h-4" aria-hidden="true" />
                  Social Login & Encrypted Medical Profile
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2942] mt-2">
                  Sign In to Manage Your Dental Visits
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Use your verified Google account for passwordless social login, enable 2-step authenticator verification (MFA), manage allergies/blood group notes, and sync offline bookings across devices.
                </p>

                {authError && (
                  <p role="alert" className="mt-4 text-xs text-red-600">
                    {authError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={!isOnline}
                  className="mt-6 inline-flex items-center justify-center gap-3 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  Continue with Google
                </button>
                {!isOnline && (
                  <p className="mt-2 text-xs text-slate-500">
                    Google Sign-In requires an internet connection. Your locally cached bookings remain visible on the right.
                  </p>
                )}
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <h3 className="font-display text-lg font-bold text-[#0F2942]">
                  Saved Offline Bookings ({appointments.length})
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Cached locally in your browser so you can view appointment details even offline.
                </p>
                <div className="mt-4 space-y-3">
                  {appointments.length === 0 ? (
                    <div className="rounded-xl bg-white border border-slate-200 p-5 text-sm text-slate-600">
                      No local bookings yet. Reserve a slot anytime from the header button.
                    </div>
                  ) : (
                    appointments.slice(0, 4).map((appt) => (
                      <div key={appt.id} className="rounded-xl bg-white border border-slate-200 p-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#0D9488]">{appt.serviceName}</span>
                          <span className="tabular-nums text-slate-500">{appt.preferredDate}</span>
                        </div>
                        <div className="text-sm font-bold text-[#0F2942] mt-1">
                          {appt.patientName} · {appt.preferredSlot}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ) : userProfile?.mfaEnabled && !mfaVerifiedSession ? (
            /* Multi-Factor Challenge Gate */
            <div className="max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D9488]">
                <KeyRound className="w-4 h-4" aria-hidden="true" />
                Multi-Factor Verification Required
              </div>
              <h2 className="font-display text-xl font-bold text-[#0F2942] mt-2">
                Enter Your 6-Digit Authenticator Code
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                To protect your medical records and appointments, enter the 6-digit TOTP code for {user.email}.
              </p>
              {getLocalMfaSecret(user.uid) && (
                <p className="mt-2 text-xs text-slate-500">
                  Tip: Open your authenticator app configured for Bengaluru Dental Care.
                </p>
              )}

              <form onSubmit={handleMfaChallengeSubmit} className="mt-5 space-y-4">
                {challengeError && (
                  <p role="alert" className="text-xs text-red-600">
                    {challengeError}
                  </p>
                )}
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={challengeCode}
                  onChange={(e) => setChallengeCode(e.target.value)}
                  placeholder="000000"
                  aria-label="6-digit TOTP verification code"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-center font-mono text-lg tracking-widest text-[#0F2942] focus:border-[#0D9488] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors cursor-pointer"
                >
                  Verify & Unlock Portal
                </button>
              </form>
            </div>
          ) : (
            /* Authenticated & MFA-Verified Portal */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left: Profile & 2FA Settings */}
              <div className="lg:col-span-5 space-y-6">
                <form
                  onSubmit={handleSaveProfile}
                  className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#0F2942]">
                        Patient Medical Profile
                      </h2>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                    <span className="text-xs font-semibold text-[#0D9488]">Verified Account</span>
                  </div>

                  {profileSavedMsg && (
                    <div className="rounded-xl bg-[#E6F4F1] px-3.5 py-2.5 text-xs text-[#0F2942] font-medium">
                      {profileSavedMsg}
                    </div>
                  )}

                  <div>
                    <label htmlFor="prof-name" className="block text-xs font-semibold text-[#0F2942] mb-1">
                      Full Name
                    </label>
                    <input
                      id="prof-name"
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#0F2942]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="prof-phone" className="block text-xs font-semibold text-[#0F2942] mb-1">
                        Mobile
                      </label>
                      <input
                        id="prof-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98450..."
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#0F2942]"
                      />
                    </div>
                    <div>
                      <label htmlFor="prof-blood" className="block text-xs font-semibold text-[#0F2942] mb-1">
                        Blood Group
                      </label>
                      <input
                        id="prof-blood"
                        type="text"
                        value={bloodGroup}
                        onChange={(e) => setBloodGroup(e.target.value)}
                        placeholder="e.g. O+"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#0F2942]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="prof-city" className="block text-xs font-semibold text-[#0F2942] mb-1">
                      Locality / City
                    </label>
                    <input
                      id="prof-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#0F2942]"
                    />
                  </div>

                  <div>
                    <label htmlFor="prof-allergies" className="block text-xs font-semibold text-[#0F2942] mb-1">
                      Allergies / Medical Notes
                    </label>
                    <textarea
                      id="prof-allergies"
                      rows={2}
                      value={allergies}
                      onChange={(e) => setAllergies(e.target.value)}
                      placeholder="e.g. Penicillin allergy, mild hypertension"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#0F2942]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="w-full py-2.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors cursor-pointer"
                  >
                    {savingProfile ? 'Saving...' : 'Save Medical Profile'}
                  </button>
                </form>

                {/* Multi-Factor Authentication Box */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 text-sm font-bold text-[#0F2942]">
                      <ShieldCheck className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                      Multi-Factor Verification (TOTP 2FA)
                    </div>
                    <span className="text-xs font-semibold text-[#0D9488]">
                      {userProfile?.mfaEnabled ? 'Active' : 'Off'}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    Add a 6-digit RFC-6238 authenticator app requirement whenever accessing your dental history.
                  </p>

                  {mfaMessage && (
                    <p className="mt-3 text-xs font-medium text-[#0D9488]">{mfaMessage}</p>
                  )}

                  {userProfile?.mfaEnabled ? (
                    <button
                      type="button"
                      onClick={disableMfa}
                      className="mt-4 px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Disable 2-Step Verification
                    </button>
                  ) : pendingSecret ? (
                    <form onSubmit={handleConfirmMfa} className="mt-4 space-y-3">
                      <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs space-y-2">
                        <div>
                          <span className="font-semibold text-[#0F2942] block">
                            1. Add Secret Key to Authenticator App:
                          </span>
                          <code className="font-mono text-[#0D9488] break-all select-all">
                            {pendingSecret}
                          </code>
                        </div>
                        <div className="text-[11px] text-slate-500 break-all">
                          URI: {buildOtpAuthUri(user.email || 'patient', pendingSecret)}
                        </div>
                        <div className="pt-1 border-t border-slate-200 flex items-center justify-between">
                          <span className="text-slate-600">Current 6-digit verification preview:</span>
                          <span className="font-mono font-bold text-[#0F2942] tabular-nums">
                            {livePreviewCode}
                          </span>
                        </div>
                      </div>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        required
                        value={totpInput}
                        onChange={(e) => setTotpInput(e.target.value)}
                        placeholder="Enter 6-digit code to confirm"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-mono text-[#0F2942]"
                      />
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="flex-1 py-2 rounded-lg bg-[#0D9488] text-white text-xs font-semibold cursor-pointer"
                        >
                          Activate 2FA
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingSecret('')}
                          className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-600 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <button
                      type="button"
                      onClick={handleBeginMfa}
                      className="mt-4 px-4 py-2 rounded-lg bg-[#0F2942] text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
                    >
                      Enable 2-Step Authenticator
                    </button>
                  )}
                </div>
              </div>

              {/* Right: Cloud & Offline Appointments */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#0F2942]">
                      Your Dental Appointments ({appointments.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      Real-time Firestore sync with automatic offline caching
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {offlineCount > 0 && isOnline && (
                      <button
                        type="button"
                        onClick={async () => {
                          const count = await syncOfflineAppointments();
                          setSyncMsg(`Synced ${count} offline booking(s) to cloud.`);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0D9488] text-[#0D9488] text-xs font-semibold hover:bg-[#E6F4F1] cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                        Sync Offline ({offlineCount})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => openBookingModal()}
                      className="px-4 py-2 rounded-lg bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] cursor-pointer"
                    >
                      New Appointment
                    </button>
                  </div>
                </div>

                {syncMsg && (
                  <div className="rounded-xl bg-[#E6F4F1] px-4 py-2.5 text-xs font-medium text-[#0F2942]">
                    {syncMsg}
                  </div>
                )}

                {appointments.length === 0 ? (
                  <div className="rounded-2xl border border-slate-200 p-10 text-center">
                    <Calendar className="w-8 h-8 text-[#0D9488] mx-auto mb-2" aria-hidden="true" />
                    <p className="text-sm font-semibold text-[#0F2942]">No Appointments Yet</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Book your consultation or preventive scaling visit in under 30 seconds.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {appointments.map((appt) => (
                      <div
                        key={appt.id}
                        className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-[#0D9488]">{appt.serviceName}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-slate-500">{appt.id}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1 text-slate-500">
                              {appt.source === 'cloud' ? (
                                <>
                                  <Cloud className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" /> Cloud
                                </>
                              ) : (
                                <>
                                  <WifiOff className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" /> Local
                                </>
                              )}
                            </span>
                            <span
                              className={`font-semibold capitalize inline-flex items-center gap-1 ${
                                appt.status === 'cancelled'
                                  ? 'text-red-600'
                                  : appt.status === 'confirmed'
                                  ? 'text-[#0D9488]'
                                  : 'text-[#0F2942]'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              {appt.status}
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
                          <div>
                            <span className="text-xs text-slate-500 block">Patient</span>
                            <span className="font-semibold text-[#0F2942]">{appt.patientName}</span>
                          </div>
                          <div>
                            <span className="text-xs text-slate-500 block">Doctor</span>
                            <span className="font-semibold text-[#0F2942]">{appt.doctorName}</span>
                          </div>
                          <div>
                            <span className="text-xs text-slate-500 block">Scheduled</span>
                            <span className="font-semibold text-[#0F2942] tabular-nums">
                              {appt.preferredDate} · {appt.preferredSlot}
                            </span>
                          </div>
                        </div>

                        {editingApptId === appt.id ? (
                          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                            <input
                              type="date"
                              value={rescheduleDate}
                              onChange={(e) => setRescheduleDate(e.target.value)}
                              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs tabular-nums"
                            />
                            <select
                              value={rescheduleSlot}
                              onChange={(e) => setRescheduleSlot(e.target.value)}
                              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs bg-white"
                            >
                              <option value="10:00 AM – 11:00 AM">10:00 AM – 11:00 AM</option>
                              <option value="11:30 AM – 12:30 PM">11:30 AM – 12:30 PM</option>
                              <option value="04:30 PM – 05:30 PM">04:30 PM – 05:30 PM</option>
                              <option value="06:30 PM – 07:30 PM">06:30 PM – 07:30 PM</option>
                            </select>
                            <button
                              type="button"
                              onClick={async () => {
                                await rescheduleAppointment(
                                  appt.id,
                                  rescheduleDate || appt.preferredDate,
                                  rescheduleSlot,
                                  appt.notes || ''
                                );
                                setEditingApptId(null);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-[#0D9488] text-white text-xs font-semibold cursor-pointer"
                            >
                              Save Slot
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingApptId(null)}
                              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-600 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          appt.status !== 'cancelled' &&
                          appt.status !== 'completed' && (
                            <div className="pt-3 border-t border-slate-100 flex items-center gap-4 text-xs">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingApptId(appt.id);
                                  setRescheduleDate(appt.preferredDate);
                                  setRescheduleSlot(appt.preferredSlot);
                                }}
                                className="font-semibold text-[#0D9488] hover:underline cursor-pointer"
                              >
                                Reschedule
                              </button>
                              <button
                                type="button"
                                onClick={() => cancelAppointment(appt.id)}
                                className="font-semibold text-slate-500 hover:text-red-600 cursor-pointer"
                              >
                                Cancel Appointment
                              </button>
                            </div>
                          )
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
