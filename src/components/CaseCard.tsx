import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ClinicalCase } from '../data/clinicData';
import { CLINIC_INFO } from '../data/clinicData';
import { CaseDiagram } from './CaseDiagram';

interface CaseCardProps {
  clinicalCase: ClinicalCase;
  onSelect: (clinicalCase: ClinicalCase) => void;
}

export function CaseCard({ clinicalCase, onSelect }: CaseCardProps) {
  const [imageError, setImageError] = useState(false);
  const showPhoto = Boolean(clinicalCase.image) && !imageError;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors duration-200 hover:border-[#0077B6]/50">
      <button
        type="button"
        onClick={() => onSelect(clinicalCase)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0077B6]"
        aria-label={`Open details for ${clinicalCase.patientName} — ${clinicalCase.category}`}
      >
        {showPhoto ? (
          <>
            <img
              src={clinicalCase.image}
              alt={`${clinicalCase.patientName} — before and after ${clinicalCase.category} dental transformation at ${CLINIC_INFO.name}`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
            />
            {clinicalCase.isBeforeAfter && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/75 via-black/35 to-transparent"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-2.5 flex items-center justify-between px-3 text-[11px] font-semibold tracking-wide text-white">
                  <span>Before</span>
                  <span>After</span>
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
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-xs font-medium text-slate-500">
            <span>{clinicalCase.caseNumber}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{clinicalCase.category}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span className="tabular-nums">Age {clinicalCase.age}</span>
          </p>

          <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#0B2545]">
            {clinicalCase.patientName}
          </h3>

          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            {clinicalCase.diagnosisSummary}
          </p>

          <p className="mt-3 border-t border-slate-100 pt-3 text-sm font-medium text-[#0077B6]">
            {clinicalCase.procedure}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelect(clinicalCase)}
          className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#0B2545] transition-colors duration-150 hover:text-[#0077B6] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] focus-visible:ring-offset-2"
        >
          View Case Details
          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}
