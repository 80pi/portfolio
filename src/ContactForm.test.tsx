import { render, fireEvent, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ContactForm from './ContactForm'
function fill() {
  fireEvent.change(screen.getByLabelText('Your name'),{target:{value:'Recruiter'}})
  fireEvent.change(screen.getByLabelText('Your email'),{target:{value:'person@example.com'}})
  fireEvent.change(screen.getByLabelText('Reason for contacting'),{target:{value:'Job opportunity'}})
  fireEvent.change(screen.getByLabelText('Message'),{target:{value:'Let us discuss the role.'}})
}
const submit=()=>fireEvent.click(screen.getByRole('button',{name:'Send message'}))
describe('contact form', () => {
  it('uses the connected Formspree endpoint by default', async () => {
    const send = vi.fn().mockResolvedValue({ok:true})
    render(<ContactForm send={send}/>)
    fill(); submit()
    await screen.findByRole('status')
    expect(send).toHaveBeenCalledWith('https://formspree.io/f/xnpvlbaw', expect.objectContaining({
      method: 'POST', headers: {Accept: 'application/json'}, body: expect.any(FormData),
    }))
    const body = send.mock.calls[0][1].body as FormData
    expect(body.get('email')).toBe('person@example.com')
    expect(body.get('reason')).toBe('Job opportunity')
    expect(body.get('message')).toBe('Let us discuss the role.')
    expect(screen.getByLabelText('Your email')).toHaveValue('')
  })
  it('clears only after a successful submission', async () => {
    const send=vi.fn().mockResolvedValue({ok:true})
    render(<ContactForm formId="abc123" send={send}/>)
    fill(); submit()
    expect(await screen.findByText('Message sent. Thank you for reaching out!')).toBeInTheDocument()
    expect(screen.getByLabelText('Your name')).toHaveValue('')
    expect(screen.getByLabelText('Message')).toHaveValue('')
  })
  it('preserves the message on rejection', async () => {
    render(<ContactForm formId="abc123" send={vi.fn().mockResolvedValue({ok:false})}/>)
    fill(); submit()
    expect(await screen.findByRole('alert')).toHaveTextContent('could not be sent')
    expect(screen.getByLabelText('Message')).toHaveValue('Let us discuss the role.')
  })
  it('does not report success if no endpoint is configured', async () => {
    const send=vi.fn()
    render(<ContactForm formId="" send={send}/>)
    fill(); submit()
    expect(await screen.findByRole('alert')).toHaveTextContent('not configured')
    expect(send).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Your name')).toHaveValue('Recruiter')
  })
  it('blocks duplicate submissions while a request is pending', async () => {
    let resolve!: (r:{ok:boolean})=>void
    const send=vi.fn().mockReturnValue(new Promise(r=>{resolve=r}))
    render(<ContactForm formId="abc123" send={send}/>)
    fill(); submit()
    expect(screen.getByRole('button',{name:'Sending…'})).toBeDisabled()
    fireEvent.submit(screen.getByTestId('contact-form'))
    expect(send).toHaveBeenCalledTimes(1)
    resolve({ok:true})
    await waitFor(()=>expect(screen.getByRole('button',{name:'Send message'})).toBeEnabled())
  })
})
