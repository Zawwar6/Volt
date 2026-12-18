import { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import Button from './Button.jsx';

const empty = { name: '', email: '', subject: '', message: '' };
const validate = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email address.';
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject.';
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.';
  return e;
};

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [sendError, setSendError] = useState('');

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus('sending');
    setSendError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const body = await response.text();
      let result;
      try {
        result = JSON.parse(body);
      } catch {
        throw new Error(
          response.status === 404
            ? 'The contact service is unavailable. Run the app with Vercel CLI or deploy it to Vercel.'
            : 'The contact service returned an unexpected response. Check the deployment logs.'
        );
      }
      if (!response.ok) {
        throw new Error(result.error || `The contact service returned HTTP ${response.status}.`);
      }
      setStatus('success');
      setValues(empty);
    } catch (error) {
      setSendError(error instanceof Error ? error.message : 'Unable to reach the contact service.');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div role="status" className="border border-volt/40 bg-volt/5 p-8">
        <CheckCircle2 className="text-volt" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-bold">Message sent</h3>
        <p className="mt-2 text-mute text-sm">Thanks for contacting us. We will get back to you soon.</p>
        <Button variant="ghost" className="mt-6" onClick={() => setStatus('idle')}>Write another message</Button>
      </div>
    );
  }

  const field = (name, label, props = {}) => (
    <div>
      <label htmlFor={name} className="block text-sm mb-2">{label}</label>
      {props.rows ? (
        <textarea id={name} name={name} value={values[name]} onChange={change} rows={props.rows} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined}
          className="w-full bg-card border border-white/10 px-4 py-3 text-sm focus:border-volt outline-none transition-colors resize-y" />
      ) : (
        <input id={name} name={name} type={props.type || 'text'} value={values[name]} onChange={change} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined}
          className="w-full bg-card border border-white/10 px-4 py-3 text-sm focus:border-volt outline-none transition-colors" />
      )}
      {errors[name] && <p id={`${name}-err`} className="mt-1.5 text-xs text-[#FF8CA5]">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {status === 'error' && (
        <div role="alert" className="flex gap-3 border border-[#FF8CA5]/40 bg-[#FF8CA5]/5 p-4 text-sm"><AlertCircle size={18} className="text-[#FF8CA5] shrink-0" aria-hidden="true" /> {sendError || 'Message could not be sent. Check your connection and try again.'}</div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">{field('name', 'Name')}{field('email', 'Email', { type: 'email' })}</div>
      {field('subject', 'Subject')}
      {field('message', 'Message', { rows: 6 })}
      <Button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending</> : 'Send message'}
      </Button>
    </form>
  );
}
