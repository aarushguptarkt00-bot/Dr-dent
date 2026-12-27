import { useEffect, useState } from 'react';
import { X, MessageCircle, Check, Phone, Clock, Building2 } from 'lucide-react';
import type { ClinicalCase } from '../data/clinicData';
import { CLINIC_INFO } from '../data/clinicData';
import { CaseDiagram } from './CaseDiagram';

interface CaseDetailModalProps {
  clinicalCase: ClinicalCase | null;
  onClose: () => void;
  onConsultCase: (clinicalCase: ClinicalCase) => void;
}

export function CaseDetailModal({ clinicalCase, onClose, onConsultCase }: CaseDetailModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [clinicalCase?.id]);

  useEffect(() => {
    if (!clinicalCase) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [clinicalCase, onClose]);

  if (!clinicalCase) return null;

  const showPhoto = Boolean(clinicalCase.image) && !imageError;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2545]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div className="text-xs font-medium text-slate-500">
            <span>{clinicalCase.caseNumber}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{clinicalCase.category}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Age {clinicalCase.age}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6]"
            aria-label="Close case details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="grid gap-8 p-6 lg:grid-cols-12 lg:items-stretch lg:p-8">
          <div className="flex flex-col gap-2 lg:col-span-5">
            <div className="relative overflow-hidden rounded-md border border-slate-200 aspect-[4/3] h-full w-full lg:aspect-auto lg:min-h-[320px]">
              {showPhoto ? (
                <>
                  <img
                    src={clinicalCase.image}
                    alt={`${clinicalCase.patientName} — before and after ${clinicalCase.category} dental case at ${CLINIC_INFO.name}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                  {clinicalCase.isBeforeAfter && (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-between px-4 text-xs font-semibold tracking-wide text-white">
                        <span>Before Treatment</span>
                        <span>After Treatment</span>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <CaseDiagram
                  variant={clinicalCase.diagramVariant}
                  caseNumber={clinicalCase.caseNumber}
                  category={clinicalCase.category}
                  airwayGain={clinicalCase.airwayGain}
                />
              )}
            </div>
            {showPhoto && clinicalCase.isBeforeAfter && (
              <p className="text-xs text-slate-500">
                Left: Pre-treatment alignment · Right: Post-treatment smile &amp; bite result
              </p>
            )}
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div>
              <h2
                id="case-modal-title"
                className="font-display text-2xl font-bold tracking-tight text-[#0B2545]"
              >
                {clinicalCase.patientName} — {clinicalCase.category} Correction
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#0077B6]">
                {clinicalCase.procedure}
              </p>

              {/* Key surgical specifications */}
              <div className="mt-5 grid grid-cols-1 gap-3 border-y border-slate-200 py-4 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-2.5 text-slate-700">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                  <span className="tabular-nums">{clinicalCase.duration}</span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-700">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                  <span>{clinicalCase.hospitalStay}</span>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="font-display text-sm font-semibold text-[#0B2545]">
                  Diagnostic Findings
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {clinicalCase.findings.map((finding, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <h3 className="font-display text-sm font-semibold text-[#0B2545]">
                  Clinical Outcome
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {clinicalCase.outcome}
                </p>
                {clinicalCase.airwayGain && (
                  <p className="mt-2 text-xs font-medium text-[#0077B6] tabular-nums">
                    Measured airway improvement: {clinicalCase.airwayGain}
                  </p>
                )}
              </div>
            </div>

            {/* Modal CTAs */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <button
                type="button"
                onClick={() => onConsultCase(clinicalCase)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#15803D] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#166534] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp
              </button>
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-5 py-3 text-sm font-medium text-[#0B2545] transition-colors duration-150 hover:bg-[#F4F7FA] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] focus-visible:ring-offset-2"
              >
                <Phone className="h-4 w-4" />
                Call Clinic
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
