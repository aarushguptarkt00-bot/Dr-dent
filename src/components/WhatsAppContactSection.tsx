import { useEffect, useState, type FormEvent } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const CONCERN_OPTIONS = [
  'Orthognathic Surgery Evaluation',
  'Class II / Recessed Chin & Overbite',
  'Class III / Underbite Correction',
  'Facial Asymmetry Correction',
  'Open Bite / Gummy Smile',
  'Sleep Apnea & Airway Expansion',
  'General Dental Consultation',
];

interface WhatsAppContactSectionProps {
  referencedCaseLabel: string;
  onClearReference: () => void;
}

interface SubmittedPayload {
  whatsappUrl: string;
  formattedMessage: string;
  name: string;
}

export function WhatsAppContactSection({
  referencedCaseLabel,
  onClearReference,
}: WhatsAppContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [concern, setConcern] = useState(CONCERN_OPTIONS[0]);
  const [visitMode, setVisitMode] = useState<'In-Clinic Visit' | 'Video Consultation'>('In-Clinic Visit');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedPayload | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (referencedCaseLabel) {
      setMessage((prev) => {
        const refLine = `I would like a consultation similar to ${referencedCaseLabel}.`;
        return prev.includes(referencedCaseLabel) ? prev : `${refLine}${prev ? `\n${prev}` : ''}`;
      });
      setSubmitted(null);
    }
  }, [referencedCaseLabel]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }

    if (trimmedMessage.length < 5) {
      setError('Please briefly describe your dental or jaw concern.');
      return;
    }

    const lines = [
      `Hello ${CLINIC_INFO.name}, I would like to book a consultation.`,
      '',
      `Name: ${trimmedName}`,
      `Phone / WhatsApp: ${trimmedPhone}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Concern: ${concern}`,
      `Consultation Type: ${visitMode}`,
      preferredDate ? `Preferred Date: ${preferredDate}` : null,
      referencedCaseLabel ? `Reference Case: ${referencedCaseLabel}` : null,
      `Message: ${trimmedMessage}`,
    ].filter((line): line is string => line !== null);

    const formattedMessage = lines.join('\n');
    const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    setSubmitted({
      whatsappUrl,
      formattedMessage,
      name: trimmedName,
    });
    setCopied(false);

    // Attempt direct launch in a new tab when allowed; fallback card always stays visible.
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setPreferredDate('');
    setMessage('');
    setConcern(CONCERN_OPTIONS[0]);
    onClearReference();
  };

  const directWhatsAppUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.name}, I would like to speak with your team about an orthognathic consultation.`
  )}`;

  return (
    <section
      id="contact"
      className="border-t border-slate-200 bg-[#F4F7FA] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#0077B6]">
            Appointments &amp; Enquiries
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B2545] sm:text-4xl [text-wrap:balance]">
            Schedule a Consultation via WhatsApp
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Fill out the form below to send your consultation request directly to our clinic
            desk on WhatsApp, or reach us by phone and email.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Clinic Contact Details */}
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-[#0B2545]">
                {CLINIC_INFO.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{CLINIC_INFO.department}</p>

              <dl className="mt-6 space-y-5 border-t border-slate-200 pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Phone Number</dt>
                    <dd className="mt-0.5 font-medium text-[#0B2545] tabular-nums">
                      <a href={CLINIC_INFO.phoneHref} className="hover:text-[#0077B6]">
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </dd>
                    <dd className="text-xs text-slate-500 tabular-nums">
                      Desk: {CLINIC_INFO.secondaryPhoneDisplay}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">WhatsApp Direct</dt>
                    <dd className="mt-0.5 font-medium text-[#0B2545] tabular-nums">
                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#15803D] hover:underline"
                      >
                        Chat on WhatsApp ({CLINIC_INFO.phoneDisplay})
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Email</dt>
                    <dd className="mt-0.5 font-medium text-[#0B2545]">
                      <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-[#0077B6]">
                        {CLINIC_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Clinic Address</dt>
                    <dd className="mt-0.5 leading-relaxed text-slate-700">
                      {CLINIC_INFO.addressLine1}
                      <br />
                      {CLINIC_INFO.addressLine2}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                  <div className="w-full">
                    <dt className="text-xs font-medium text-slate-500">Consultation Hours</dt>
                    <dd className="mt-1 space-y-1 text-slate-700">
                      {CLINIC_INFO.hours.map((row) => (
                        <div key={row.days} className="flex items-center justify-between gap-4 text-xs sm:text-sm">
                          <span className="text-slate-600">{row.days}</span>
                          <span className="font-medium text-[#0B2545] tabular-nums">
                            {row.time}
                          </span>
                        </div>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Fill-Up Form */}
          <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#15803D]" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0B2545]">
                      WhatsApp Message Ready for {submitted.name}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      Your consultation form has been formatted for {CLINIC_INFO.name}. Click the
                      button below if WhatsApp did not open automatically.
                    </p>
                  </div>
                </div>

                <pre className="whitespace-pre-wrap rounded-md border border-slate-200 bg-[#F4F7FA] p-4 font-sans text-sm leading-relaxed text-slate-700">
                  {submitted.formattedMessage}
                </pre>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={submitted.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#15803D] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#166534] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Open in WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-5 py-3 text-sm font-medium text-[#0B2545] transition-colors hover:bg-[#F4F7FA] whitespace-nowrap"
                  >
                    {copied ? <Check className="h-4 w-4 text-[#15803D]" /> : <Copy className="h-4 w-4" />}
                    {copied ? 'Copied' : 'Copy Message'}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center rounded-md px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-[#0B2545] whitespace-nowrap"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                  <h3 className="font-display text-lg font-semibold text-[#0B2545]">
                    Patient Consultation Form
                  </h3>
                  <span className="text-xs font-medium text-[#15803D]">
                    Connects directly to WhatsApp
                  </span>
                </div>

                {referencedCaseLabel && (
                  <div className="flex items-center justify-between gap-3 rounded-md border border-[#0077B6]/25 bg-[#0077B6]/5 px-4 py-2.5 text-sm text-[#0B2545]">
                    <span>
                      Reference selected: <strong className="font-semibold">{referencedCaseLabel}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={onClearReference}
                      className="text-xs font-medium text-[#0077B6] hover:underline whitespace-nowrap"
                    >
                      Clear
                    </button>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-sm font-medium text-[#0B2545]"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rohan Sharma"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-sm font-medium text-[#0B2545]"
                    >
                      Phone / WhatsApp Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 tabular-nums focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-email"
                      className="block text-sm font-medium text-[#0B2545]"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="patient-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="block text-sm font-medium text-[#0B2545]"
                    >
                      Preferred Date (Optional)
                    </label>
                    <input
                      id="preferred-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-concern"
                      className="block text-sm font-medium text-[#0B2545]"
                    >
                      Treatment / Case Category
                    </label>
                    <select
                      id="patient-concern"
                      value={concern}
                      onChange={(e) => setConcern(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
                    >
                      {CONCERN_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-[#0B2545]">
                      Consultation Mode
                    </span>
                    <div className="mt-1.5 grid grid-cols-2 gap-1 rounded-md border border-slate-200 bg-[#F4F7FA] p-1">
                      {(['In-Clinic Visit', 'Video Consultation'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setVisitMode(mode)}
                          className={`rounded px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                            visitMode === mode
                              ? 'bg-white text-[#0B2545] shadow-sm'
                              : 'text-slate-600 hover:text-[#0B2545]'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="patient-message"
                    className="block text-sm font-medium text-[#0B2545]"
                  >
                    Tell Us About Your Concern <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="patient-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your jaw/bite symptoms, whether you already have braces or X-rays, and preferred call time."
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {error}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-slate-500">
                    Clicking submit opens WhatsApp with your filled details ready to send.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#166534] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Form on WhatsApp
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
