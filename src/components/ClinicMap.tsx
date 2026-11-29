import React, { useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

const ClinicMarkerWithInfo: React.FC = () => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={CLINIC_INFO.coordinates}
        title={CLINIC_INFO.name}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#0D9488" borderColor="#0F2942" glyphColor="#FFFFFF" scale={1.15} />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)} maxWidth={260}>
          <div className="p-1 text-[#0F2942]">
            <p className="font-bold text-sm">{CLINIC_INFO.name}</p>
            <p className="text-xs text-slate-600 mt-1">{CLINIC_INFO.addressLine1}</p>
            <p className="text-xs text-slate-600">{CLINIC_INFO.landmark}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const ClinicMap: React.FC<{ heightClass?: string }> = ({
  heightClass = 'h-[360px]',
}) => {
  const { isOnline, gmpQuotaExceeded } = useClinic();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`;

  if (!apiKey || !isOnline || gmpQuotaExceeded) {
    return (
      <div
        className={`w-full ${heightClass} rounded-2xl border border-slate-200 bg-gradient-to-br from-[#E6F4F1] via-white to-slate-50 p-6 flex flex-col justify-between`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D9488]">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            Indiranagar, Bengaluru · 12.9784° N, 77.6408° E
          </div>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:text-[#0D9488] underline underline-offset-4"
          >
            Open in Google Maps
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="my-auto max-w-md">
          <h3 className="font-display text-lg font-bold text-[#0F2942]">
            {CLINIC_INFO.addressLine1}
          </h3>
          <p className="text-sm text-slate-600 mt-1">{CLINIC_INFO.addressLine2}</p>
          <p className="text-xs text-slate-500 mt-3">{CLINIC_INFO.landmark}</p>
          <p className="text-xs text-slate-500 mt-1">{CLINIC_INFO.parking}</p>
        </div>

        <div className="text-xs text-slate-500">
          Mon–Sat: 9:30 AM – 8:30 PM · Sun: 10:00 AM – 2:00 PM
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full ${heightClass} rounded-2xl overflow-hidden border border-slate-200 relative`}>
      <APIProvider apiKey={apiKey} libraries={['marker']} language="en" region="IN">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={CLINIC_INFO.coordinates}
          defaultZoom={15}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <ClinicMarkerWithInfo />
        </GoogleMap>
      </APIProvider>
    </div>
  );
};
