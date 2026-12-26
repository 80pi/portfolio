import { useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, LoaderCircle } from 'lucide-react'

type Send = (url: string, init: RequestInit) => Promise<{ ok: boolean }>
type Status = { kind: 'idle' | 'sending' | 'success' | 'error'; message?: string }
const defaultFormId = 'xnpvlbaw' // Public Formspree form ID, not a secret.
const reasons = ['Job opportunity', 'Project collaboration', 'Professional networking', 'Other']

export default function ContactForm({ formId = import.meta.env.VITE_FORMSPREE_ID || defaultFormId, send = fetch }: { formId?: string; send?: Send }) {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const pending = useRef(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current) return
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const body = new FormData(form)
    if (['name', 'message'].some(key => !String(body.get(key) ?? '').trim())) {
      setStatus({ kind: 'error', message: 'Please provide your name and a meaningful message.' })
      return
    }
    if (!/^[a-z0-9]+$/i.test(formId)) {
      setStatus({kind:'error', message:'The contact form is not configured yet. Please connect with me on LinkedIn.'})
      return
    }
    pending.current = true
    setStatus({ kind: 'sending' })
    try {
      const result = await send('https://formspree.io/f/' + formId, {
        method: 'POST', headers: { Accept: 'application/json' }, body,
      })
      if (!result.ok) throw new Error('Request failed')
      form.reset()
      setStatus({ kind: 'success', message: 'Message sent. Thank you for reaching out!' })
    } catch {
      setStatus({ kind: 'error', message: 'Your message could not be sent. Please try again or reach out on LinkedIn.' })
    } finally {
      pending.current = false
    }
  }

  return <form className="contact-form" onSubmit={submit} data-testid="contact-form">
    <fieldset disabled={status.kind === 'sending'}>
      <div className="form-grid">
        <label>Your name<input name="name" placeholder="Your full name" autoComplete="name" required maxLength={100} /></label>
        <label>Your email<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={254} /></label>
        <label className="full">Reason for contacting<select name="reason" defaultValue="" required><option value="" disabled>Select a reason</option>{reasons.map(reason => <option key={reason}>{reason}</option>)}</select></label>
        <label className="full">Message<textarea name="message" rows={4} placeholder="Tell me what you have in mind..." required maxLength={3000} /></label>
      </div>
      <div className="honeypot" aria-hidden="true"><label>Leave this blank<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      <p className="form-note">Your details will be sent via Formspree so I can respond to your message.</p>
      <button className="button primary send" type="submit" disabled={status.kind === 'sending'}>{status.kind === 'sending' ? <><LoaderCircle size={18} className="spinner"/>Sending…</> : <>Send message <ArrowUpRight size={17}/></>}</button>
    </fieldset>
    {status.kind === 'error' && <p className="notice error" role="alert">{status.message}</p>}
    {status.kind === 'success' && <p className="notice success" role="status"><CheckCircle2 size={18}/>{status.message}</p>}
  </form>
}
