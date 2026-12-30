import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/siteData';

interface ContactSectionProps {
  selectedServiceTitle: string;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const trimmedPhone = values.phone.trim();
  if (trimmedPhone.length > 0) {
    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      errors.phone = 'Please enter a valid phone number, or leave this field blank.';
    }
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Please share a brief note about your space or cleaning needs (at least 10 characters).';
  }

  return errors;
}

export function ContactSection({ selectedServiceTitle }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    service: selectedServiceTitle || 'Regular Cleaning',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedInquiry, setCopiedInquiry] = useState(false);

  useEffect(() => {
    if (selectedServiceTitle) {
      setValues((prev) => ({ ...prev, service: selectedServiceTitle }));
      setSubmitted(false);
    }
  }, [selectedServiceTitle]);

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const element = document.getElementById(`quote-${firstErrorField}`);
      element?.focus();
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const formattedInquiryText = [
    `Cleaning Quote Inquiry — ${BUSINESS_INFO.name}`,
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    values.phone.trim() ? `Phone: ${values.phone.trim()}` : 'Phone: Not provided',
    `Service: ${values.service}`,
    '',
    'Message:',
    values.message.trim(),
  ].join('\n');

  const mailtoHref = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
    `Cleaning Quote Request: ${values.service} — ${values.name.trim()}`
  )}&body=${encodeURIComponent(formattedInquiryText)}`;

  const handleCopyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(formattedInquiryText);
      setCopiedInquiry(true);
      window.setTimeout(() => setCopiedInquiry(false), 2400);
    } catch {
      setCopiedInquiry(false);
    }
  };

  return (
    <section id="contact" className="bg-[#F3EFE7]/80 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Contact Info & Existing Square Booking Link */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#0D7F7C]">Booking & Contact</p>
            <h2 className="mt-2.5 font-serif text-[clamp(1.9rem,3.3vw,2.7rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#1F2421]">
              Ready for a calmer, cleaner space?
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#4A514D]">
              Send us a quick note about your home or office to prepare your free quote, or reach
              out directly by email.
            </p>

            {/* Direct Info List */}
            <div className="mt-8 space-y-5 border-y border-[#E5E0D5] py-6">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7F7C]" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-medium text-[#666E6A]">Email</p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="break-all text-[15px] font-medium text-[#1F2421] underline decoration-[#B8DDD9] underline-offset-4 transition-colors hover:text-[#0D7F7C]"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 rounded-md border border-[#E5E0D5] bg-white px-2.5 py-1 text-[12px] font-medium text-[#4A514D] transition-colors hover:border-[#0D7F7C] hover:text-[#0D7F7C]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0D7F7C]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7F7C]" aria-hidden="true" />
                <div>
                  <p className="text-[12px] font-medium text-[#666E6A]">Location</p>
                  <p className="mt-0.5 text-[15px] font-medium text-[#1F2421]">
                    {BUSINESS_INFO.location} ({BUSINESS_INFO.postalCode})
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Free Quote Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E5E0D5] bg-white p-6 shadow-[0_18px_48px_-32px_rgba(31,36,33,0.3)] sm:p-9">
              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-7">
                    <h3 className="font-serif text-[25px] font-medium text-[#1F2421]">
                      Request a Free Quote
                    </h3>
                    <p className="mt-1.5 text-[14px] text-[#666E6A]">
                      Share your details below and we will prepare your message addressed directly
                      to {BUSINESS_INFO.email}.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block text-[13px] font-medium text-[#1F2421]"
                      >
                        Full Name <span className="text-[#0D7F7C]">*</span>
                      </label>
                      <input
                        id="quote-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'quote-name-error' : undefined}
                        placeholder="Your name"
                        className={`mt-1.5 h-11 w-full rounded-lg border bg-[#FAF8F4] px-3.5 text-[15px] text-[#1F2421] placeholder:text-[#88908B] transition-colors focus:border-[#0D7F7C] focus:bg-white focus:outline-none ${
                          errors.name ? 'border-[#B42318]' : 'border-[#DDD7CA]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="quote-name-error"
                          role="alert"
                          className="mt-1.5 text-[13px] text-[#B42318]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="quote-email"
                        className="block text-[13px] font-medium text-[#1F2421]"
                      >
                        Email Address <span className="text-[#0D7F7C]">*</span>
                      </label>
                      <input
                        id="quote-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'quote-email-error' : undefined}
                        placeholder="you@example.com"
                        className={`mt-1.5 h-11 w-full rounded-lg border bg-[#FAF8F4] px-3.5 text-[15px] text-[#1F2421] placeholder:text-[#88908B] transition-colors focus:border-[#0D7F7C] focus:bg-white focus:outline-none ${
                          errors.email ? 'border-[#B42318]' : 'border-[#DDD7CA]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="quote-email-error"
                          role="alert"
                          className="mt-1.5 text-[13px] text-[#B42318]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-[13px] font-medium text-[#1F2421]"
                      >
                        Phone Number <span className="font-normal text-[#666E6A]">(Optional)</span>
                      </label>
                      <input
                        id="quote-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
                        placeholder="Your phone number"
                        className={`mt-1.5 h-11 w-full rounded-lg border bg-[#FAF8F4] px-3.5 text-[15px] text-[#1F2421] placeholder:text-[#88908B] transition-colors focus:border-[#0D7F7C] focus:bg-white focus:outline-none ${
                          errors.phone ? 'border-[#B42318]' : 'border-[#DDD7CA]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="quote-phone-error"
                          role="alert"
                          className="mt-1.5 text-[13px] text-[#B42318]"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Service Selection */}
                    <div>
                      <label
                        htmlFor="quote-service"
                        className="block text-[13px] font-medium text-[#1F2421]"
                      >
                        Service Needed
                      </label>
                      <select
                        id="quote-service"
                        name="service"
                        value={values.service}
                        onChange={(e) => handleFieldChange('service', e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-lg border border-[#DDD7CA] bg-[#FAF8F4] px-3.5 text-[15px] text-[#1F2421] transition-colors focus:border-[#0D7F7C] focus:bg-white focus:outline-none"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Multiple Services / Custom Quote">
                          Multiple Services / Custom Quote
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mt-5">
                    <label
                      htmlFor="quote-message"
                      className="block text-[13px] font-medium text-[#1F2421]"
                    >
                      Message & Space Details <span className="text-[#0D7F7C]">*</span>
                    </label>
                    <textarea
                      id="quote-message"
                      name="message"
                      rows={5}
                      required
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'quote-message-error' : undefined}
                      placeholder="Tell us about your home or workspace, preferred frequency (one-time, weekly, bi-weekly), and any priority rooms or appliances."
                      className={`mt-1.5 w-full resize-y rounded-lg border bg-[#FAF8F4] p-3.5 text-[15px] leading-[1.6] text-[#1F2421] placeholder:text-[#88908B] transition-colors focus:border-[#0D7F7C] focus:bg-white focus:outline-none ${
                        errors.message ? 'border-[#B42318]' : 'border-[#DDD7CA]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="quote-message-error"
                        role="alert"
                        className="mt-1.5 text-[13px] text-[#B42318]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#0D7F7C] px-7 text-[15px] font-medium text-white transition-colors hover:bg-[#0A6664] whitespace-nowrap shrink-0"
                    >
                      <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Prepare Quote Inquiry</span>
                    </button>
                    <p className="text-[12px] text-[#666E6A]">
                      No spam or automated signup—opens ready to email directly.
                    </p>
                  </div>
                </form>
              ) : (
                <div role="status" aria-live="polite">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F4F3] text-[#0D7F7C]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-[25px] font-medium text-[#1F2421]">
                    Your inquiry is ready to send
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#4A514D]">
                    To ensure your message reaches {BUSINESS_INFO.name} directly without third-party
                    delays, open it in your email app addressed to{' '}
                    <span className="font-medium text-[#1F2421]">{BUSINESS_INFO.email}</span> or
                    copy the summary below.
                  </p>

                  <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#E5E0D5] bg-[#FAF8F4] p-4 font-sans text-[14px] leading-[1.6] text-[#1F2421]">
                    {formattedInquiryText}
                  </pre>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0D7F7C] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#0A6664]"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyInquiry}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#E5E0D5] bg-white px-5 text-[14px] font-medium text-[#1F2421] transition-colors hover:bg-[#F3EFE7]"
                    >
                      {copiedInquiry ? (
                        <>
                          <Check className="h-4 w-4 text-[#0D7F7C]" aria-hidden="true" />
                          <span>Summary Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-3 py-2 text-[14px] font-medium text-[#4A514D] underline decoration-[#C7C1B4] underline-offset-4 transition-colors hover:text-[#1F2421]"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
