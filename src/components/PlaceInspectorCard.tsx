import {
  Calendar,
  Clock,
  Compass,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  Orbit,
  Star,
  Sun,
  Users,
  X,
} from 'lucide-react';
import React, {useMemo} from 'react';
import {UI_COPY} from '../i18n/translations';
import {
  BH_AERIAL_FALLBACK_IMAGE,
  deriveTravelTips,
} from '../services/placesTourService';
import type {AppLanguage, RouteSegmentInfo, TourPlace} from '../types/tour';

interface PlaceInspectorCardProps {
  lang: AppLanguage;
  place: TourPlace | null;
  stopNumber: number | null;
  onClose: () => void;
  onOrbitPlace: () => void;
  onComputeRoute: () => void;
  isComputingRoute: boolean;
  routeInfo: RouteSegmentInfo | null;
  routeError: string | null;
  canComputeRoute: boolean;
  is3DMode: boolean;
  streetViewOpen: boolean;
  onToggleStreetView: () => void;
}

export const PlaceInspectorCard: React.FC<PlaceInspectorCardProps> = ({
  lang,
  place,
  stopNumber,
  onClose,
  onOrbitPlace,
  onComputeRoute,
  isComputingRoute,
  routeInfo,
  routeError,
  canComputeRoute,
  is3DMode,
  streetViewOpen,
  onToggleStreetView,
}) => {
  const copy = UI_COPY[lang];
  const locale = lang === 'en' ? 'en-US' : 'pt-BR';

  const travelTips = useMemo(
    () => (place ? deriveTravelTips(place, lang) : null),
    [place, lang]
  );

  if (!place || !travelTips) return null;

  const formattedRating =
    place.rating != null
      ? lang === 'en'
        ? place.rating.toFixed(1)
        : place.rating.toFixed(1).replace('.', ',')
      : null;

  return (
    <section
      aria-label={place.displayName}
      className="pointer-events-auto flex max-h-[calc(100vh-8.5rem)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-xl border border-white/12 bg-[#0E1114]/88 shadow-2xl backdrop-blur-md sm:w-[360px]"
    >
      {/* Hero Photo */}
      <div className="relative h-44 w-full shrink-0 overflow-hidden bg-slate-900">
        <img
          src={place.photoUrl || BH_AERIAL_FALLBACK_IMAGE}
          alt={place.displayName}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1114] via-black/35 to-transparent" />

        <button
          type="button"
          onClick={onClose}
          aria-label={copy.closeDetailsAria}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="absolute right-4 bottom-3 left-4">
          {stopNumber !== null && (
            <p className="font-mono text-xs font-medium tracking-wide text-sky-300 tabular-nums">
              {copy.stopLabel} {String(stopNumber).padStart(2, '0')}
            </p>
          )}
          <h2 className="font-display mt-0.5 text-xl leading-snug font-semibold text-balance text-white">
            {place.displayName}
          </h2>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="hud-scroll space-y-4 overflow-y-auto p-4">
        {/* Unboxed Metadata Line */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-300">
          {place.primaryTypeDisplayName && (
            <span>{place.primaryTypeDisplayName}</span>
          )}
          {place.primaryTypeDisplayName && formattedRating && (
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
          )}
          {formattedRating && (
            <span className="inline-flex items-center gap-1 font-mono tabular-nums text-amber-300">
              <Star
                className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                aria-hidden="true"
              />
              {formattedRating}
              {place.userRatingCount != null && (
                <span className="text-slate-400">
                  ({place.userRatingCount.toLocaleString(locale)})
                </span>
              )}
            </span>
          )}
          {place.isOpenNow !== null && place.isOpenNow !== undefined && (
            <>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span
                className={
                  place.isOpenNow ? 'text-emerald-400' : 'text-slate-400'
                }
              >
                {place.isOpenNow ? copy.openNow : copy.closedNow}
              </span>
            </>
          )}
        </div>

        {place.editorialSummary && (
          <p className="text-sm leading-relaxed text-slate-200">
            {place.editorialSummary}
          </p>
        )}

        <div className="space-y-2 border-t border-white/10 pt-3 text-xs text-slate-300">
          <div className="flex items-start gap-2">
            <MapPin
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400"
              aria-hidden="true"
            />
            <span>{place.formattedAddress}</span>
          </div>

          {place.weekdayDescriptions && place.weekdayDescriptions.length > 0 && (
            <details className="group">
              <summary className="flex cursor-pointer items-center gap-2 text-slate-300 transition-colors hover:text-white">
                <Clock
                  className="h-3.5 w-3.5 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <span>{copy.openingHours}</span>
              </summary>
              <ul className="mt-2 space-y-1 pl-5.5 text-[11px] text-slate-400">
                {place.weekdayDescriptions.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </details>
          )}
        </div>

        {/* Travel Tips Section */}
        <div className="space-y-2.5 rounded-lg border border-white/10 bg-white/[0.04] p-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display flex items-center gap-1.5 text-xs font-semibold tracking-wide text-sky-300 uppercase">
              <Sun className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              {copy.travelTipsTitle}
            </h3>
            {travelTips.popularityNote && (
              <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                {place.userRatingCount?.toLocaleString(locale)} {copy.reviewsShort}
              </span>
            )}
          </div>

          <dl className="space-y-2 text-xs">
            <div className="flex items-start gap-2">
              <Users
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300"
                aria-hidden="true"
              />
              <div>
                <dt className="font-medium text-slate-200">
                  {copy.peakHoursLabel}
                </dt>
                <dd className="mt-0.5 leading-relaxed text-slate-300 tabular-nums">
                  {travelTips.peakHours}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Clock
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <div>
                <dt className="font-medium text-slate-200">
                  {copy.quietWindowLabel}
                </dt>
                <dd className="mt-0.5 leading-relaxed text-slate-300 tabular-nums">
                  {travelTips.quietWindow}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Calendar
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400"
                aria-hidden="true"
              />
              <div>
                <dt className="font-medium text-slate-200">
                  {copy.bestSeasonLabel}
                </dt>
                <dd className="mt-0.5 leading-relaxed text-slate-300">
                  {travelTips.bestSeason}
                </dd>
              </div>
            </div>
          </dl>
        </div>

        {/* Route Result */}
        {routeInfo && (
          <div className="rounded-lg border border-sky-400/25 bg-sky-500/10 p-3 text-xs">
            <p className="font-medium text-sky-200">
              {copy.routeTitle}: {routeInfo.fromName} → {routeInfo.toName}
            </p>
            <p className="font-mono mt-1 text-slate-200 tabular-nums">
              {routeInfo.distanceText} · {routeInfo.durationText} {copy.byCar}
            </p>
          </div>
        )}

        {routeError && (
          <p className="text-xs text-amber-300">{routeError}</p>
        )}

        {/* Primary Actions */}
        <div className="flex flex-wrap gap-2 border-t border-white/10 pt-3">
          {is3DMode ? (
            <button
              type="button"
              onClick={onOrbitPlace}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-slate-950 transition-colors hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-sky-300"
            >
              <Orbit className="h-3.5 w-3.5" />
              {copy.orbit360}
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleStreetView}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-slate-950 transition-colors hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-sky-300"
            >
              <Compass className="h-3.5 w-3.5" />
              {streetViewOpen ? copy.backToMap : copy.streetView360}
            </button>
          )}

          {canComputeRoute && (
            <button
              type="button"
              onClick={onComputeRoute}
              disabled={isComputingRoute}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-medium whitespace-nowrap text-white transition-colors hover:bg-white/15 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              {isComputingRoute ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Navigation className="h-3.5 w-3.5" />
              )}
              {copy.computeRoute}
            </button>
          )}

          {place.googleMapsURI && (
            <a
              href={place.googleMapsURI}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-3 py-2 text-xs font-medium whitespace-nowrap text-slate-200 transition-colors hover:bg-white/12 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Maps
            </a>
          )}
        </div>
      </div>
    </section>
  );
};
