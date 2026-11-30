import {CarFront, Compass, Pencil, RotateCcw, X} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {
  DEFAULT_TRANSPORT_HOST_BY_LANG,
  UI_COPY,
} from '../i18n/translations';
import type {AppLanguage, TransportHostProfile} from '../types/tour';

interface TransportHostCardProps {
  lang: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  isOpen: boolean;
  profile: TransportHostProfile;
  onSaveProfile: (next: TransportHostProfile) => void;
  onResetProfile: () => void;
  onClose: () => void;
}

export const TransportHostCard: React.FC<TransportHostCardProps> = ({
  lang,
  onChangeLanguage,
  isOpen,
  profile,
  onSaveProfile,
  onResetProfile,
  onClose,
}) => {
  const copy = UI_COPY[lang];
  const defaultHost = DEFAULT_TRANSPORT_HOST_BY_LANG[lang];
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<TransportHostProfile>(profile);

  useEffect(() => {
    if (!isEditing) {
      setDraft(profile);
    }
  }, [profile, isEditing, isOpen]);

  if (!isOpen) return null;

  const handleStartEdit = () => {
    setDraft(profile);
    setIsEditing(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      organizationName:
        draft.organizationName.trim() || defaultHost.organizationName,
      driverName: draft.driverName.trim() || defaultHost.driverName,
      serviceTagline: draft.serviceTagline.trim() || defaultHost.serviceTagline,
      shortBio: draft.shortBio.trim() || defaultHost.shortBio,
      tourPrompt: draft.tourPrompt.trim() || defaultHost.tourPrompt,
    });
    setIsEditing(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.hostDialogAria}
      className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-[#090C10]/65 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#0E1114]/95 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 pt-5 pb-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/12 text-sky-400">
              <CarFront className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] font-medium tracking-wide text-sky-300 uppercase">
                {copy.hostEyebrow}
              </p>
              <h2 className="font-display mt-0.5 text-lg leading-snug font-semibold text-white">
                {profile.organizationName}
              </h2>
              <p className="mt-0.5 text-xs text-slate-300">
                {profile.driverName} · {profile.serviceTagline}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <div
              role="group"
              aria-label={copy.languageToggleAria}
              className="flex items-center rounded-lg border border-white/10 bg-white/5 p-0.5"
            >
              {(['pt', 'en'] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLanguage(code)}
                    aria-pressed={active}
                    className={`font-mono rounded-md px-1.5 py-0.5 text-[11px] font-semibold uppercase transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${
                      active
                        ? 'bg-sky-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            {!isEditing && (
              <button
                type="button"
                onClick={handleStartEdit}
                title={copy.hostEditTitle}
                aria-label={copy.hostEditTitle}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/12 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.hostCloseAria}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/12 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        {isEditing ? (
          <form onSubmit={handleSubmit} className="space-y-3 p-5">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                {copy.hostFieldOrg}
              </label>
              <input
                type="text"
                value={draft.organizationName}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    organizationName: e.target.value,
                  }))
                }
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  {copy.hostFieldDriver}
                </label>
                <input
                  type="text"
                  value={draft.driverName}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      driverName: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  {copy.hostFieldTagline}
                </label>
                <input
                  type="text"
                  value={draft.serviceTagline}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      serviceTagline: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                {copy.hostFieldBio}
              </label>
              <textarea
                rows={2}
                value={draft.shortBio}
                onChange={(e) =>
                  setDraft((prev) => ({...prev, shortBio: e.target.value}))
                }
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                {copy.hostFieldPrompt}
              </label>
              <textarea
                rows={2}
                value={draft.tourPrompt}
                onChange={(e) =>
                  setDraft((prev) => ({...prev, tourPrompt: e.target.value}))
                }
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  onResetProfile();
                  setDraft(defaultHost);
                  setIsEditing(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {copy.hostResetDefault}
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-lg border border-white/12 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {copy.cancel}
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400"
                >
                  {copy.save}
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="space-y-4 p-5">
            <p className="text-sm leading-relaxed text-slate-200">
              {profile.shortBio}
            </p>

            <div className="flex items-start gap-2.5 rounded-xl border border-sky-400/25 bg-sky-500/10 p-3.5 text-xs leading-relaxed text-sky-100">
              <Compass
                className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                aria-hidden="true"
              />
              <p>{profile.tourPrompt}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-sky-300"
            >
              <Compass className="h-4 w-4" />
              {copy.exploreTourCta}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
