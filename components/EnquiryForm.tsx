'use client';

import { useState, type FormEvent } from 'react';

type EnquiryFields = {
  fullName: string;
  phone: string;
  email: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof EnquiryFields, string>>;

type EnquiryFormProps = {
  propertyName: string;
  propertyReference: string;
};

const initialFields: EnquiryFields = {
  fullName: '',
  phone: '',
  email: '',
  message: '',
};

const inputClassName =
  'mt-2 h-12 w-full rounded-xl border border-ink/15 bg-white px-4 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-bronze focus:ring-4 focus:ring-bronze/10 disabled:cursor-not-allowed disabled:opacity-60';

const validate = (fields: EnquiryFields): FieldErrors => {
  const errors: FieldErrors = {};
  const phone = fields.phone.replace(/[^\d+]/g, '');

  if ((fields.fullName.trim().match(/\p{L}/gu)?.length ?? 0) < 2) errors.fullName = 'Enter your full name.';
  if (!/^\+?\d{7,15}$/.test(phone)) errors.phone = 'Enter a valid phone number with 7 to 15 digits.';
  if (fields.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = 'Enter a valid email address.';
  if (fields.message.trim().length < 10) errors.message = 'Enter a message of at least 10 characters.';

  return errors;
};

export default function EnquiryForm({ propertyName, propertyReference }: EnquiryFormProps) {
  const [fields, setFields] = useState(initialFields);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const updateField = (field: keyof EnquiryFields, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    setStatus(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const errors = validate(fields);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      const control = event.currentTarget.elements.namedItem(Object.keys(errors)[0]);
      if (control instanceof HTMLElement) control.focus();
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const apiBaseUrl = (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\/$/, '');
      const response = await fetch(`${apiBaseUrl}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fields.fullName.trim(),
          phone: fields.phone,
          email: fields.email.trim(),
          message: fields.message.trim(),
          propertyReference,
        }),
      });
      const result = (await response.json().catch(() => null)) as { message?: string } | null;

      if (!response.ok) {
        throw new Error(result?.message || 'Your enquiry could not be submitted. Please try again.');
      }

      setFields(initialFields);
      setStatus({ type: 'success', message: result?.message || 'Your enquiry has been received.' });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Your enquiry could not be submitted. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-ink/10 bg-white p-5 shadow-elevated sm:p-7">
      <p className="eyebrow">Private enquiry</p>
      <h2 className="mt-3 font-display text-3xl font-medium text-ink">Arrange a conversation.</h2>
      <p className="mt-3 text-sm leading-6 text-ink/60">Tell us how we can help with {propertyName}.</p>

      <div className="mt-6 space-y-4">
        <label htmlFor="enquiry-name" className="block text-sm font-semibold text-ink">
          Full name <span aria-hidden="true" className="text-bronze">*</span>
          <input id="enquiry-name" name="fullName" autoComplete="name" required maxLength={100} value={fields.fullName} onChange={(event) => updateField('fullName', event.target.value)} disabled={isSubmitting} aria-invalid={Boolean(fieldErrors.fullName)} aria-describedby={fieldErrors.fullName ? 'enquiry-name-error' : undefined} className={inputClassName} />
          {fieldErrors.fullName ? <span id="enquiry-name-error" className="mt-1 block text-xs font-normal text-ink/70">{fieldErrors.fullName}</span> : null}
        </label>

        <label htmlFor="enquiry-phone" className="block text-sm font-semibold text-ink">
          Phone number <span aria-hidden="true" className="text-bronze">*</span>
          <input id="enquiry-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={24} value={fields.phone} onChange={(event) => updateField('phone', event.target.value)} disabled={isSubmitting} aria-invalid={Boolean(fieldErrors.phone)} aria-describedby={fieldErrors.phone ? 'enquiry-phone-error' : undefined} className={inputClassName} />
          {fieldErrors.phone ? <span id="enquiry-phone-error" className="mt-1 block text-xs font-normal text-ink/70">{fieldErrors.phone}</span> : null}
        </label>

        <label htmlFor="enquiry-email" className="block text-sm font-semibold text-ink">
          Email <span className="font-normal text-ink/50">(optional)</span>
          <input id="enquiry-email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={160} value={fields.email} onChange={(event) => updateField('email', event.target.value)} disabled={isSubmitting} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'enquiry-email-error' : undefined} className={inputClassName} />
          {fieldErrors.email ? <span id="enquiry-email-error" className="mt-1 block text-xs font-normal text-ink/70">{fieldErrors.email}</span> : null}
        </label>

        <label htmlFor="enquiry-reference" className="block text-sm font-semibold text-ink">
          Property reference
          <input id="enquiry-reference" name="propertyReference" value={propertyReference} readOnly className={`${inputClassName} bg-canvas text-ink/65`} />
        </label>

        <label htmlFor="enquiry-message" className="block text-sm font-semibold text-ink">
          Message <span aria-hidden="true" className="text-bronze">*</span>
          <textarea id="enquiry-message" name="message" required rows={4} maxLength={1_000} value={fields.message} onChange={(event) => updateField('message', event.target.value)} disabled={isSubmitting} aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? 'enquiry-message-error' : undefined} className="mt-2 w-full resize-y rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-bronze focus:ring-4 focus:ring-bronze/10 disabled:cursor-not-allowed disabled:opacity-60" />
          {fieldErrors.message ? <span id="enquiry-message-error" className="mt-1 block text-xs font-normal text-ink/70">{fieldErrors.message}</span> : null}
        </label>
      </div>

      {status ? (
        <p role={status.type === 'error' ? 'alert' : 'status'} className={`mt-5 rounded-xl px-4 py-3 text-sm leading-6 ${status.type === 'success' ? 'bg-canvas text-ink' : 'border border-bronze/30 bg-canvas text-ink'}`}>
          {status.message}
        </p>
      ) : null}

      <button type="submit" disabled={isSubmitting} className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-xl bg-ink px-6 text-sm font-semibold text-white transition hover:bg-bronze hover:text-ink focus:outline-none focus:ring-4 focus:ring-bronze/20 disabled:cursor-not-allowed disabled:opacity-60">
        {isSubmitting ? 'Sending enquiry…' : 'Submit enquiry'}
      </button>
    </form>
  );
}
