import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  Search,
  Mail,
  MapPin,
} from 'lucide-react';
import {
  CASE_CATEGORIES,
  CLINICAL_CASES,
  CLINIC_INFO,
  CLINIC_METRICS,
  PLANNING_STEPS,
  PROCEDURES,
  type CaseCategory,
  type ClinicalCase,
} from './data/clinicData';
import { Header } from './components/Header';
import { CaseCard } from './components/CaseCard';
import { CaseDetailModal } from './components/CaseDetailModal';
import { WhatsAppContactSection } from './components/WhatsAppContactSection';

const CASES_PER_PAGE = 6;

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CaseCategory>('All Cases');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCase, setActiveCase] = useState<ClinicalCase | null>(null);
  const [referencedCaseLabel, setReferencedCaseLabel] = useState('');
  const [heroImageError, setHeroImageError] = useState(false);
  const [planningImageError, setPlanningImageError] = useState(false);

  const filteredCases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CLINICAL_CASES.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All Cases' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.patientName.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.diagnosisSummary.toLowerCase().includes(q) ||
        item.procedure.toLowerCase().includes(q) ||
        item.caseNumber.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredCases.length / CASES_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedCases = useMemo(() => {
    const start = (safePage - 1) * CASES_PER_PAGE;
    return filteredCases.slice(start, start + CASES_PER_PAGE);
  }, [filteredCases, safePage]);

  const handleCategoryChange = (category: CaseCategory) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleConsultCase = (clinicalCase: ClinicalCase) => {
    setReferencedCaseLabel(
      `${clinicalCase.caseNumber} (${clinicalCase.patientName} — ${clinicalCase.category})`
    );
    setActiveCase(null);
    setTimeout(scrollToContact, 120);
  };

  const floatingWhatsAppUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.name}, I would like to ask about orthognathic surgery consultation.`
  )}`;

  return (
    <div id="top" className="min-h-screen bg-white text-slate-900">
      <Header onBookClick={scrollToContact} />

      <main>
        {/* Hero Banner — mirroring prestigious European maxillofacial institute layout */}
        <section className="relative overflow-hidden bg-[#0B2545] text-white">
          {!heroImageError && (
            <img
              src={CLINIC_INFO.heroImage}
              alt={`${CLINIC_INFO.name} architectural surgical and consultation corridor`}
              referrerPolicy="no-referrer"
              onError={() => setHeroImageError(true)}
              className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B2545]/95 via-[#0B2545]/82 to-[#0B2545]/45"
          />

          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-sky-200/90">
              <span>Home</span>
              <span className="mx-2" aria-hidden="true">/</span>
              <span>Orthognathic Surgery</span>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-white">Clinical Cases</span>
            </nav>

            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              Orthognathic Surgery Clinical Cases
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {CLINIC_INFO.name} combines 3D virtual surgical planning with minimally invasive
              jaw correction to resolve functional bite disorders, sleep apnea, and facial
              asymmetry with predictable harmony.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0077B6] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0096C7] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2545]"
              >
                <MessageCircle className="h-4 w-4" />
                Book WhatsApp Consultation
              </button>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/20 whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2545]"
              >
                <Phone className="h-4 w-4" />
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </section>

        {/* Full-width 4-column Clinical Highlights Row */}
        <section className="border-b border-slate-200 bg-[#F4F7FA]">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
              {CLINIC_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={idx > 0 ? 'lg:border-l lg:border-slate-200 lg:pl-8' : ''}
                >
                  <p className="font-display text-2xl font-bold tracking-tight text-[#0B2545] tabular-nums sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 sm:text-sm">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Clinical Cases Archive with Category Filter & Pagination */}
        <section id="clinical-cases" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#0077B6]">
                Patient Archive
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B2545] sm:text-4xl [text-wrap:balance]">
                Before &amp; After Clinical Cases
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                Browse documented before and after dental and jaw correction cases across
                Class II, Class III, asymmetry, open bite, gummy smile, and sleep apnea at{' '}
                {CLINIC_INFO.name}.
              </p>
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search diagnosis or procedure"
                aria-label="Search clinical cases"
                className="w-full rounded-md border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
              />
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter clinical cases by diagnosis"
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {CASE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] focus-visible:ring-offset-2 ${
                    isActive
                      ? 'bg-[#0B2545] text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-[#F4F7FA] hover:text-[#0B2545]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Result count line */}
          <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
            <span className="tabular-nums">
              Showing {paginatedCases.length} of {filteredCases.length} clinical cases
            </span>
            <span className="tabular-nums">
              Page {safePage} of {totalPages}
            </span>
          </div>

          {/* 3-Column Clinical Cases Grid */}
          {paginatedCases.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {paginatedCases.map((clinicalCase) => (
                <CaseCard
                  key={clinicalCase.id}
                  clinicalCase={clinicalCase}
                  onSelect={setActiveCase}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-lg border border-slate-200 bg-[#F4F7FA] px-6 py-14 text-center">
              <p className="font-display text-lg font-semibold text-[#0B2545]">
                No matching clinical cases found
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                Try clearing your search or selecting another diagnosis category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Cases');
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
                className="mt-4 rounded-md bg-[#0B2545] px-4 py-2 text-sm font-medium text-white hover:bg-[#0077B6]"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Pagination Footer */}
          {totalPages > 1 && (
            <nav
              aria-label="Clinical cases pagination"
              className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6"
            >
              <p className="text-sm text-slate-500 tabular-nums">
                Page {safePage} of {totalPages}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-[#F4F7FA] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    aria-current={page === safePage ? 'page' : undefined}
                    className={`h-9 w-9 rounded-md text-sm font-medium tabular-nums transition-colors ${
                      page === safePage
                        ? 'bg-[#0B2545] text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-[#F4F7FA]'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-[#F4F7FA] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </nav>
          )}
        </section>

        {/* Specialized Procedures Section */}
        <section id="procedures" className="border-t border-slate-200 bg-[#F4F7FA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#0077B6]">
                Surgical Specialties
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B2545] sm:text-4xl [text-wrap:balance]">
                Core Orthognathic Procedures
              </h2>
            </div>

            <div className="mt-10 grid gap-x-10 gap-y-8 border-t border-slate-200 pt-10 sm:grid-cols-2 lg:grid-cols-3">
              {PROCEDURES.map((proc, index) => (
                <div key={proc.title} className="space-y-2">
                  <span className="font-mono text-xs font-medium text-[#0077B6] tabular-nums">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#0B2545]">
                    {proc.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">{proc.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3D Virtual Surgical Planning Section */}
        <section id="planning" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-[#0B2545] lg:col-span-6">
              {!planningImageError ? (
                <img
                  src={CLINIC_INFO.planningImage}
                  alt="3D CBCT cranial and jaw virtual surgical planning workstation at Livor Dental Clinic"
                  referrerPolicy="no-referrer"
                  onError={() => setPlanningImageError(true)}
                  className="h-full min-h-[320px] w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[320px] items-center justify-center p-8 text-center text-white">
                  <div>
                    <p className="font-display text-xl font-semibold">
                      3D Virtual Surgical Planning Suite
                    </p>
                    <p className="mt-2 text-sm text-sky-200">
                      Millimeter-accurate CBCT osteotomy modeling and custom surgical guides.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#0077B6]">
                Precision Workflow
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B2545] sm:text-4xl [text-wrap:balance]">
                Digital 3D Planning Before Every Procedure
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Every jaw correction at {CLINIC_INFO.name} is rehearsed virtually before you
                enter the surgical suite, shortening recovery and clarifying expected outcomes.
              </p>

              <ol className="mt-8 space-y-5 border-t border-slate-200 pt-6">
                {PLANNING_STEPS.map((step) => (
                  <li key={step.number} className="grid grid-cols-[2.5rem_1fr] gap-3">
                    <span className="font-mono text-sm font-semibold text-[#0077B6] tabular-nums">
                      {step.number}.
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#0B2545]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Contact Details & WhatsApp Consultation Fill-Up Form */}
        <WhatsAppContactSection
          referencedCaseLabel={referencedCaseLabel}
          onClearReference={() => setReferencedCaseLabel('')}
        />
      </main>

      {/* Institutional Footer */}
      <footer className="bg-[#0B2545] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-xl font-bold tracking-tight text-white">
                {CLINIC_INFO.name}
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
                Dedicated center for orthognathic jaw surgery, 3D virtual surgical planning,
                sleep apnea airway correction, and comprehensive dental care.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-sky-300 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-sky-400" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-semibold text-white">Quick Links</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#clinical-cases" className="hover:text-white">
                    Clinical Cases
                  </a>
                </li>
                <li>
                  <a href="#procedures" className="hover:text-white">
                    Procedures
                  </a>
                </li>
                <li>
                  <a href="#planning" className="hover:text-white">
                    3D Planning
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    WhatsApp Appointment
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-semibold text-white">Contact Details</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <span>
                    {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                  <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white">
                    {CLINIC_INFO.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                  <a
                    href={floatingWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    WhatsApp Consultation Desk
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.</p>
            <p>Orthognathic Surgery · 3D Virtual Planning · Patient Care Standards</p>
          </div>
        </div>
      </footer>

      {/* Case Detail Modal */}
      <CaseDetailModal
        clinicalCase={activeCase}
        onClose={() => setActiveCase(null)}
        onConsultCase={handleConsultCase}
      />

      {/* Compact WhatsApp Quick Action */}
      <a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${CLINIC_INFO.name} on WhatsApp`}
        className="fixed bottom-5 right-5 z-30 inline-flex h-12 items-center gap-2 rounded-full bg-[#15803D] px-4 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    </div>
  );
}
