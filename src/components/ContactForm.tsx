import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_hexkq1i';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_nl4on9x';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'DS6KqTYT2acZNCzG_';

const FIELD_CLASS =
  'w-full rounded-md border border-line-strong/40 bg-canvas px-3.5 py-2.5 text-sm text-fg placeholder:text-subtle transition-colors focus:border-action focus:outline-none';
const LABEL_CLASS = 'block font-mono text-xs text-muted';

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [errorDetail, setErrorDetail] = useState<string>('');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
    if (status === 'error') {
      setStatus('idle');
      setErrorDetail('');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus('submitting');
    setErrorDetail('');

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY);
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error: unknown) {
      const errObj = error as { status?: number; text?: string };
      const detail = errObj?.text
        ? `${errObj.status ?? ''} ${errObj.text}`.trim()
        : 'Email service temporarily unavailable.';
      console.warn('EmailJS submission failed:', detail);
      setErrorDetail(detail);
      setStatus('error');
    }
  };

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formState.name || 'Visitor'}`,
  )}&body=${encodeURIComponent(
    `${formState.message}\n\n---\nFrom: ${formState.name}\nEmail: ${formState.email}`,
  )}`;

  const buttonTone =
    status === 'success'
      ? 'bg-success text-on-accent'
      : status === 'error'
        ? 'bg-alert text-on-accent'
        : 'bg-action text-on-accent hover:opacity-90';

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <span className="font-serif text-lg font-medium text-fg">Send a note</span>
        <span className="font-mono text-xs text-subtle">Direct inbox</span>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="name" className={LABEL_CLASS}>
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          autoComplete="name"
          value={formState.name}
          onChange={handleChange}
          className={FIELD_CLASS}
          placeholder="Your name"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="email" className={LABEL_CLASS}>
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          autoComplete="email"
          value={formState.email}
          onChange={handleChange}
          className={FIELD_CLASS}
          placeholder="you@example.com"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="message" className={LABEL_CLASS}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={formState.message}
          onChange={handleChange}
          className={`${FIELD_CLASS} resize-none`}
          placeholder="Role details, project idea, or just a quick hello..."
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="submit"
          disabled={status === 'submitting' || status === 'success'}
          className={`inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-75 ${buttonTone}`}
        >
          {status === 'idle' && (
            <>
              <span>Send message</span>
              <Send size={14} aria-hidden="true" />
            </>
          )}
          {status === 'submitting' && (
            <>
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-on-accent/30 border-t-on-accent"
              />
              <span>Sending...</span>
            </>
          )}
          {status === 'success' && (
            <>
              <span>Sent</span>
              <CheckCircle2 size={14} aria-hidden="true" />
            </>
          )}
          {status === 'error' && (
            <>
              <span>Retry</span>
              <AlertCircle size={14} aria-hidden="true" />
            </>
          )}
        </button>

        {status === 'error' && (
          <a
            href={mailtoHref}
            className="editorial-link inline-flex items-center gap-1.5 font-mono text-xs text-accent-text"
          >
            <Mail size={13} aria-hidden="true" />
            <span>Open in email app →</span>
          </a>
        )}
      </div>

      {status === 'error' && errorDetail && (
        <p className="rounded-md border border-alert/30 bg-canvas px-3 py-2 font-mono text-xs text-alert">
          Form gateway notice ({errorDetail}). You can click &ldquo;Open in email app&rdquo; above
          to email {PERSONAL_INFO.email} directly.
        </p>
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {status === 'success' && 'Your message was sent.'}
        {status === 'error' &&
          'Your message could not be sent via form gateway. Use the direct email link instead.'}
      </p>
    </form>
  );
}
