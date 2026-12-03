import { useRef, useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Container } from '../components/Container';
import { FormField } from '../components/FormField';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { services } from '../data/services';

const SERVICE_OPTIONS = [
  { value: '', label: 'Select a service' },
  ...services.map((s) => ({ value: s.name, label: s.name })),
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_REGEX = /^[+\d\s\-()]+$/;

function validateField(field, value) {
  const trimmed = (value ?? '').trim();

  switch (field) {
    case 'name':
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address.';
      return '';
    case 'phone': {
      if (!trimmed) return 'Please enter your phone number.';
      if (!PHONE_CHARS_REGEX.test(trimmed)) {
        return 'Phone may only contain digits, spaces, +, -, and parentheses.';
      }
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        return 'Phone number must contain 7 to 15 digits.';
      }
      return '';
    }
    case 'service':
      if (!trimmed) return 'Please select a service.';
      return '';
    case 'message':
      if (!trimmed) return 'Please share a few details about your project.';
      if (trimmed.length < 10) return 'Project details must be at least 10 characters.';
      return '';
    default:
      return '';
  }
}

/**
 * Section 09 — Contact.
 * Client-side validation (on blur & submit, focusing first invalid field)
 * and real submission via Web3Forms API.
 */
export function Contact({ selectedService = '', onServiceChange }) {
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    botcheck: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [serverError, setServerError] = useState('');

  const formRef = useRef(null);

  const currentValues = {
    ...formValues,
    service: selectedService,
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    if (field === 'service') {
      onServiceChange?.(value);
    } else {
      setFormValues((prev) => ({ ...prev, [field]: value }));
    }

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
    if (status === 'error') {
      setStatus('idle');
      setServerError('');
    }
  };

  const handleBlur = (field) => () => {
    const msg = validateField(field, currentValues[field]);
    setErrors((prev) => ({ ...prev, [field]: msg }));
  };

  const submitToWeb3Forms = async () => {
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
      setStatus('error');
      setServerError(
        'Form submission is not configured (missing VITE_WEB3FORMS_KEY). Please try again later.'
      );
      return;
    }

    setStatus('submitting');
    setServerError('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: 'New enquiry — Atelier Interiors (demo)',
          from_name: 'Atelier Interiors (Portfolio Demo)',
          name: currentValues.name.trim(),
          email: currentValues.email.trim(),
          phone: currentValues.phone.trim(),
          service: currentValues.service,
          message: currentValues.message.trim(),
          botcheck: currentValues.botcheck,
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setStatus('success');
        setFormValues({ name: '', email: '', phone: '', message: '', botcheck: '' });
        onServiceChange?.('');
        setErrors({});
      } else {
        setStatus('error');
        setServerError(
          data?.message || 'Unable to send your enquiry right now. Please try again.'
        );
      }
    } catch {
      setStatus('error');
      setServerError(
        'Network error while sending your enquiry. Please check your connection and retry.'
      );
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Honeypot check
    if (formValues.botcheck) {
      return;
    }

    const fields = ['name', 'email', 'phone', 'service', 'message'];
    const fieldIds = {
      name: 'contact-name',
      email: 'contact-email',
      phone: 'contact-phone',
      service: 'contact-service',
      message: 'contact-details',
    };

    const nextErrors = {};
    let firstInvalidField = null;

    for (const field of fields) {
      const msg = validateField(field, currentValues[field]);
      if (msg) {
        nextErrors[field] = msg;
        if (!firstInvalidField) firstInvalidField = field;
      }
    }

    setErrors(nextErrors);

    if (firstInvalidField) {
      const el = formRef.current?.querySelector(`#${fieldIds[firstInvalidField]}`);
      el?.focus();
      return;
    }

    await submitToWeb3Forms();
  };

  const isSubmitting = status === 'submitting';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-[72px] sm:py-[96px] lg:py-[144px] border-t border-charcoal/10"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left column: Heading & demo contact details */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label-uppercase text-bronze mb-4">Enquiries</p>
              <h2
                id="contact-heading"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.06]"
              >
                Let&apos;s Create Something Beautiful.
              </h2>

              <p className="mt-6 text-sm sm:text-base leading-relaxed text-muted max-w-md">
                Share a brief outline of your space, timeline, and ambitions. We respond to new
                commission enquiries within two business days.
              </p>

              <dl className="mt-10 space-y-6 border-t border-charcoal/15 pt-8 text-sm">
                <div>
                  <dt className="label-uppercase text-muted flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-bronze shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>Email (Demo)</span>
                  </dt>
                  <dd className="mt-1 pl-6.5">
                    <a
                      href="mailto:studio@atelier-demo.example"
                      className="text-charcoal hover:text-bronze transition-colors"
                    >
                      studio@atelier-demo.example
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="label-uppercase text-muted flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-bronze shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>Telephone (Demo)</span>
                  </dt>
                  <dd className="mt-1 pl-6.5 text-charcoal">+91 00000 00000 (demo)</dd>
                </div>

                <div>
                  <dt className="label-uppercase text-muted flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-bronze shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>Studio (Fictional)</span>
                  </dt>
                  <dd className="mt-1 pl-6.5 text-charcoal leading-relaxed">
                    14B Kala Ghoda Lane, Fort
                    <br />
                    Mumbai 400001, India (fictional)
                  </dd>
                </div>
              </dl>

              <div className="mt-8">
                <a
                  href="https://wa.me/910000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 border border-charcoal/30 px-5 py-3 text-xs uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-bronze hover:text-bronze"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>WhatsApp Shortcut (Demo)</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right column: Enquiry form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="bg-beige/35 border border-charcoal/10 p-6 sm:p-10 space-y-5"
              >
                {/* Hidden honeypot field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-botcheck">Leave this field empty</label>
                  <input
                    id="contact-botcheck"
                    type="text"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formValues.botcheck}
                    onChange={handleChange('botcheck')}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    id="contact-name"
                    name="name"
                    label="Name"
                    placeholder="Your full name"
                    autoComplete="name"
                    value={formValues.name}
                    onChange={handleChange('name')}
                    onBlur={handleBlur('name')}
                    error={errors.name}
                    disabled={isSubmitting}
                    required
                  />
                  <FormField
                    id="contact-email"
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={formValues.email}
                    onChange={handleChange('email')}
                    onBlur={handleBlur('email')}
                    error={errors.email}
                    disabled={isSubmitting}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    label="Phone"
                    placeholder="+91 98000 00000"
                    autoComplete="tel"
                    value={formValues.phone}
                    onChange={handleChange('phone')}
                    onBlur={handleBlur('phone')}
                    error={errors.phone}
                    disabled={isSubmitting}
                    required
                  />
                  <FormField
                    id="contact-service"
                    name="service"
                    as="select"
                    label="Service Interested In"
                    options={SERVICE_OPTIONS}
                    value={selectedService}
                    onChange={handleChange('service')}
                    onBlur={handleBlur('service')}
                    error={errors.service}
                    disabled={isSubmitting}
                    required
                  />
                </div>

                <FormField
                  id="contact-details"
                  name="message"
                  as="textarea"
                  label="Project Details"
                  placeholder="Tell us about your location, approximate area, and timeline..."
                  value={formValues.message}
                  onChange={handleChange('message')}
                  onBlur={handleBlur('message')}
                  error={errors.message}
                  disabled={isSubmitting}
                  required
                />

                {status === 'success' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 border border-bronze/40 bg-ivory p-4 text-sm text-charcoal"
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-bronze shrink-0 mt-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium">Enquiry received</p>
                      <p className="mt-1 text-muted">
                        Thank you for your note. The developer has received your demonstration
                        enquiry.
                      </p>
                    </div>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="flex items-start justify-between gap-4 border border-red-800/30 bg-red-50/70 p-4 text-sm text-red-900"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        className="h-5 w-5 text-red-700 shrink-0 mt-0.5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium">Submission failed</p>
                        <p className="mt-1 text-red-800">{serverError}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={submitToWeb3Forms}
                      className="shrink-0 border border-red-800/40 px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-red-900 hover:bg-red-900 hover:text-ivory transition-colors cursor-pointer"
                    >
                      Retry
                    </button>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <Button type="submit" variant="primary" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Send Enquiry</span>
                    )}
                  </Button>
                </div>

                <p className="pt-2 text-xs text-muted border-t border-charcoal/10">
                  Portfolio demo — enquiries are received by the developer, not a real studio.
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
