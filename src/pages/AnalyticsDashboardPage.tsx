import React, { useMemo, useState } from 'react';
import { BarChart3, CalendarCheck, Eye, MousePointerClick } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { TREATMENTS } from '../data/clinicData';

export const AnalyticsDashboardPage: React.FC = () => {
  const { analyticsEvents, appointments, isOnline } = useClinic();
  const [deviceFilter, setDeviceFilter] = useState<'all' | 'desktop' | 'tablet' | 'mobile'>('all');

  const filteredEvents = useMemo(() => {
    if (deviceFilter === 'all') return analyticsEvents;
    return analyticsEvents.filter((e) => e.deviceType === deviceFilter);
  }, [analyticsEvents, deviceFilter]);

  const metrics = useMemo(() => {
    const pageViews = filteredEvents.filter((e) => e.eventType === 'page_view').length;
    const bookingStarts = filteredEvents.filter((e) => e.eventType === 'booking_started').length;
    const bookingCompleted = filteredEvents.filter(
      (e) => e.eventType === 'booking_completed'
    ).length;
    const galleryInteracts = filteredEvents.filter(
      (e) => e.eventType === 'gallery_compare'
    ).length;
    const blogReads = filteredEvents.filter((e) => e.eventType === 'blog_read').length;
    const conversionRate =
      pageViews > 0 ? Math.min(100, Math.round((appointments.length / pageViews) * 1000) / 10) : 0;
    const emiCount = appointments.filter((a) => a.emiRequested).length;

    return {
      pageViews,
      bookingStarts,
      bookingCompleted,
      galleryInteracts,
      blogReads,
      conversionRate,
      emiCount,
    };
  }, [appointments, filteredEvents]);

  const treatmentBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const t of TREATMENTS) counts[t.shortTitle] = 0;
    for (const a of appointments) {
      counts[a.serviceName] = (counts[a.serviceName] || 0) + 1;
    }
    const maxVal = Math.max(1, ...Object.values(counts));
    return Object.entries(counts).map(([name, count]) => ({
      name,
      count,
      pct: Math.round((count / maxVal) * 100),
    }));
  }, [appointments]);

  const topPages = useMemo(() => {
    const map: Record<string, number> = {};
    for (const ev of filteredEvents) {
      if (ev.eventType === 'page_view') {
        map[ev.pagePath] = (map[ev.pagePath] || 0) + 1;
      }
    }
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
  }, [filteredEvents]);

  return (
    <div className="bg-white">
      <section className="bg-[#E6F4F1]/50 border-b border-slate-200/70 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0D9488]">
              Live Conversion & Visitor Telemetry · {isOnline ? 'Cloud + Local Sync' : 'Offline Cache'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F2942] mt-1 tracking-tight">
              Clinic Conversion Analytics Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              Real-time metrics derived directly from patient page navigation, gallery interactions, blog reads, and appointment submissions.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200 self-start md:self-auto">
            {(['all', 'desktop', 'tablet', 'mobile'] as const).map((dev) => (
              <button
                key={dev}
                type="button"
                onClick={() => setDeviceFilter(dev)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                  deviceFilter === dev
                    ? 'bg-[#0F2942] text-white'
                    : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                {dev}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* KPI Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Tracked Page Views</span>
                <Eye className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
              </div>
              <div className="font-mono text-3xl font-bold text-[#0F2942] mt-2 tabular-nums">
                {metrics.pageViews}
              </div>
              <div className="text-xs text-slate-500 mt-1">Across 14 clinic pages</div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Booking Funnel Starts</span>
                <MousePointerClick className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
              </div>
              <div className="font-mono text-3xl font-bold text-[#0F2942] mt-2 tabular-nums">
                {metrics.bookingStarts}
              </div>
              <div className="text-xs text-slate-500 mt-1">Modal & quick-form opens</div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Confirmed Bookings</span>
                <CalendarCheck className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
              </div>
              <div className="font-mono text-3xl font-bold text-[#0F2942] mt-2 tabular-nums">
                {appointments.length}
              </div>
              <div className="text-xs text-[#0D9488] font-medium mt-1 tabular-nums">
                {metrics.emiCount} requested 0% EMI
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Visit-to-Booking Rate</span>
                <BarChart3 className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
              </div>
              <div className="font-mono text-3xl font-bold text-[#0F2942] mt-2 tabular-nums">
                {metrics.conversionRate}%
              </div>
              <div className="text-xs text-slate-500 mt-1 tabular-nums">
                {metrics.galleryInteracts} slider drags · {metrics.blogReads} reads
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Bookings by Treatment */}
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#0F2942]">
                Appointment Demand by Specialty
              </h2>
              <div className="mt-5 space-y-4">
                {treatmentBreakdown.map((row) => (
                  <div key={row.name}>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="font-medium text-[#0F2942]">{row.name}</span>
                      <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                        {row.count} bookings
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#0D9488] transition-all"
                        style={{ width: `${row.count === 0 ? 4 : row.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Most Visited Routes */}
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#0F2942]">
                Top Visited Pages
              </h2>
              {topPages.length === 0 ? (
                <p className="mt-4 text-sm text-slate-500">
                  Navigate across treatment, gallery, or FAQ pages to populate route telemetry.
                </p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs text-slate-500">
                        <th className="py-2.5 font-semibold">Route Path</th>
                        <th className="py-2.5 font-semibold text-right">Views</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {topPages.map(([path, count]) => (
                        <tr key={path} className="hover:bg-slate-50/70">
                          <td className="py-2.5 font-mono text-xs text-[#0F2942]">{path}</td>
                          <td className="py-2.5 font-mono text-xs font-semibold text-right text-[#0D9488] tabular-nums">
                            {count}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Recent Event Log */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#0F2942]">
              Recent Visitor Interaction Stream
            </h2>
            {filteredEvents.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">No events recorded yet for this filter.</p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2.5 pr-4 font-semibold">Event</th>
                      <th className="py-2.5 pr-4 font-semibold">Detail</th>
                      <th className="py-2.5 pr-4 font-semibold">Route</th>
                      <th className="py-2.5 pr-4 font-semibold">Device</th>
                      <th className="py-2.5 font-semibold text-right">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {filteredEvents.slice(0, 15).map((ev) => (
                      <tr key={ev.id} className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-4 font-mono font-semibold text-[#0D9488]">
                          {ev.eventType}
                        </td>
                        <td className="py-2.5 pr-4 text-[#0F2942]">{ev.label}</td>
                        <td className="py-2.5 pr-4 font-mono text-slate-500">{ev.pagePath}</td>
                        <td className="py-2.5 pr-4 capitalize text-slate-600">{ev.deviceType}</td>
                        <td className="py-2.5 text-right font-mono text-slate-500 tabular-nums">
                          {new Date(ev.timestampIso).toLocaleTimeString('en-IN', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
