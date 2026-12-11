import { useState } from 'react'
import { profile } from '../data/portfolio.js'

/*
  The form posts to FormSubmit (https://formsubmit.co) – a free service that
  forwards submissions to your email. No account or backend needed.

  FIRST TIME ONLY: after deploying, send yourself one test message.
  FormSubmit will email you an activation link – click it, and every
  message after that will arrive in your inbox.
*/
const ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errors, setErrors] = useState({})

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Please enter a valid email'
    if (form.message.trim().length < 10) e.message = 'Message should be at least 10 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _subject: form.subject || `Portfolio message from ${form.name}`,
          message: form.message,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('sent')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    form.subject || 'Hello Prasanna'
  )}&body=${encodeURIComponent(form.message)}`

  if (status === 'sent') {
    return (
      <div className="form form--done reveal in" role="status">
        <div className="form__check">✓</div>
        <h3>Message sent!</h3>
        <p className="muted">Thank you for reaching out. I'll get back to you soon.</p>
        <button className="btn btn--ghost btn--sm" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form className="form reveal" onSubmit={submit} noValidate>
      <div className="form__row">
        <Field label="Your name" id="name" error={errors.name}>
          <input id="name" value={form.name} onChange={update('name')} autoComplete="name" placeholder="Jane Recruiter" />
        </Field>
        <Field label="Your email" id="email" error={errors.email}>
          <input id="email" type="email" value={form.email} onChange={update('email')} autoComplete="email" placeholder="jane@company.com" />
        </Field>
      </div>
      <Field label="Subject" id="subject">
        <input id="subject" value={form.subject} onChange={update('subject')} placeholder="Java Developer opportunity" />
      </Field>
      <Field label="Message" id="message" error={errors.message}>
        <textarea id="message" rows="5" value={form.message} onChange={update('message')} placeholder="Hi Prasanna, …" />
      </Field>
      <button className="btn btn--primary form__submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      {status === 'error' && (
        <p className="form__error" role="alert">
          Something went wrong. You can <a href={mailto}>send it by email instead</a>.
        </p>
      )}
    </form>
  )
}

function Field({ label, id, error, children }) {
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <span className="field__msg">{error}</span>}
    </div>
  )
}
