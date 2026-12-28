import { FormEvent, useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { InquiryType } from '../data/content';

interface InquiryModalProps {
  isOpen: boolean;
  initialType: InquiryType;
  initialContext?: string;
  onClose: () => void;
}

const INQUIRY_TYPES: InquiryType[] = [
  'Book Consultation',
  'Book Order',
  'Speaking & Media',
  'Corporate / Bluetide Inquiry',
];

interface SubmittedSummary {
  name: string;
  email: string;
  phone: string;
  inquiryType: InquiryType;
  message: string;
}

export function InquiryModal({
  isOpen,
  initialType,
  initialContext,
  onClose,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>(initialType);
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setInquiryType(initialType);
    setSubmitted(null);
    setErrorMessage('');
    if (initialContext) {
      setMessage(`Regarding: ${initialContext}\n\n`);
    } else {
      setMessage('');
    }
  }, [isOpen, initialType, initialContext]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail) {
      setErrorMessage('Please enter both your name and email address.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    setErrorMessage('');
    setSubmitted({
      name: trimmedName,
      email: trimmedEmail,
      phone: phone.trim(),
      inquiryType,
      message: trimmedMessage,
    });
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setSubmitted(null);
    setErrorMessage('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#05070B]/82 backdrop-blur-sm"
      />

      {/* Modal Container */}
      <div className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-xl border border-white/12 bg-[#111622] shadow-[0_35px_90px_-20px_rgba(0,0,0,0.9)]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-8">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A45D] uppercase sm:text-[11px]">
              Office of Ifeanyi Enyia
            </p>
            <h2
              id="inquiry-modal-title"
              className="mt-1 font-editorial text-2xl font-medium text-[#F8F9FA]"
            >
              {submitted ? 'Request Received' : 'Book Consultation & Inquiry'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-[#9CA3AF] transition-colors hover:border-[#C8A45D] hover:text-[#F8F9FA] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 sm:px-8 sm:py-7">
          {submitted ? (
            <div className="space-y-6">
              <div className="flex items-start gap-4 rounded-lg border border-[#C8A45D]/35 bg-[#C8A45D]/8 p-5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#C8A45D] text-[#0B0E14]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium text-[#F8F9FA]">
                    Thank you, {submitted.name}.
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#9CA3AF]">
                    Your{' '}
                    <span className="text-[#F8F9FA]">
                      {submitted.inquiryType}
                    </span>{' '}
                    submission has been logged. Our office will respond via{' '}
                    <span className="text-[#C8A45D]">{submitted.email}</span>.
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-white/10 border-y border-white/10 text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#9CA3AF]">Inquiry Type</dt>
                  <dd className="text-right font-medium text-[#F8F9FA]">
                    {submitted.inquiryType}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#9CA3AF]">Email</dt>
                  <dd className="text-right text-[#F8F9FA]">
                    {submitted.email}
                  </dd>
                </div>
                {submitted.phone && (
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#9CA3AF]">Phone / WhatsApp</dt>
                    <dd className="text-right text-[#F8F9FA]">
                      {submitted.phone}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[42px] rounded-md border border-white/15 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#9CA3AF] uppercase transition-colors hover:border-white/35 hover:text-[#F8F9FA] cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[42px] rounded-md bg-[#C8A45D] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#0B0E14] uppercase transition-colors hover:bg-[#D4AF37] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {initialContext && (
                <div className="border-b border-white/10 pb-4 text-xs text-[#9CA3AF]">
                  <span className="font-semibold text-[#C8A45D]">Context:</span>{' '}
                  {initialContext}
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium tracking-wider text-[#D1D5DB] uppercase"
                  >
                    Full Name <span className="text-[#C8A45D]">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-md border border-white/15 bg-[#0B0E14] px-3.5 py-2.5 text-sm text-[#F8F9FA] placeholder:text-[#9CA3AF]/50 focus:border-[#C8A45D] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-medium tracking-wider text-[#D1D5DB] uppercase"
                  >
                    Email Address <span className="text-[#C8A45D]">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@organization.com"
                    className="mt-2 w-full rounded-md border border-white/15 bg-[#0B0E14] px-3.5 py-2.5 text-sm text-[#F8F9FA] placeholder:text-[#9CA3AF]/50 focus:border-[#C8A45D] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-xs font-medium tracking-wider text-[#D1D5DB] uppercase"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 / +44 / +234 ..."
                    className="mt-2 w-full rounded-md border border-white/15 bg-[#0B0E14] px-3.5 py-2.5 text-sm text-[#F8F9FA] placeholder:text-[#9CA3AF]/50 focus:border-[#C8A45D] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-type"
                    className="block text-xs font-medium tracking-wider text-[#D1D5DB] uppercase"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="inquiry-type"
                    value={inquiryType}
                    onChange={(e) =>
                      setInquiryType(e.target.value as InquiryType)
                    }
                    className="mt-2 w-full rounded-md border border-white/15 bg-[#0B0E14] px-3.5 py-2.5 text-sm text-[#F8F9FA] focus:border-[#C8A45D] focus:outline-none"
                  >
                    {INQUIRY_TYPES.map((typeOption) => (
                      <option key={typeOption} value={typeOption}>
                        {typeOption}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-medium tracking-wider text-[#D1D5DB] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details of your book order, event date, media request, or executive correspondence..."
                  className="mt-2 w-full resize-none rounded-md border border-white/15 bg-[#0B0E14] px-3.5 py-2.5 text-sm leading-relaxed text-[#F8F9FA] placeholder:text-[#9CA3AF]/50 focus:border-[#C8A45D] focus:outline-none"
                />
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="rounded-md border border-red-400/40 bg-red-950/40 px-3.5 py-2.5 text-xs text-red-200"
                >
                  {errorMessage}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] rounded-md border border-white/15 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#9CA3AF] uppercase transition-colors hover:border-white/35 hover:text-[#F8F9FA] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] rounded-md bg-[#C8A45D] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#0B0E14] uppercase transition-colors hover:bg-[#D4AF37] cursor-pointer"
                >
                  Send Inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
