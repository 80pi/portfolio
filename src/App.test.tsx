import { render, screen, fireEvent, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, beforeEach } from 'vitest'
import App from './App'
beforeEach(() => localStorage.clear())
function mount(path = '/') {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
}
describe('portfolio navigation', () => {
  it('introduces the current role and never displays private contact information', () => {
    mount()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Gopi Venkata Ajay Tammana')
    expect(screen.getByText('Software Engineer 2 at JPMorganChase')).toBeInTheDocument()
    expect(screen.getByText('56–62%')).toBeInTheDocument()
    expect(screen.getByText('~90%')).toBeInTheDocument()
    expect(screen.getByText('XState')).toBeInTheDocument()
    expect(screen.getByText('JPMC AWS AI League')).toBeInTheDocument()
    const links = screen.getAllByRole('link', {name:'Download Resume'})
    expect(links.length).toBeGreaterThan(0)
    for (const link of links) {
      expect(link).toHaveAttribute('href', '/gopi-tammana-resume.pdf')
      expect(link).toHaveTextContent('Resume')
    }
    expect(document.body.textContent).not.toMatch(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|\b(?:\+91[\s-]?)?\d{10}\b/i)
  })
  it('renders a case study at its direct route', () => {
    mount('/projects/money-lens')
    expect(screen.getByRole('heading', {level:1})).toHaveTextContent('MoneyLens')
    expect(screen.getByRole('link', {name:/view source/i})).toHaveAttribute('href','https://github.com/80pi/money-lens')
  })
  it('offers a route back when a project is unknown', () => {
    mount('/projects/not-a-project')
    expect(screen.getByRole('heading', {level:1})).toHaveTextContent('Page not found')
    expect(screen.getByRole('link',{name:'Back to portfolio'})).toHaveAttribute('href','/')
  })
  it('switches the theme and remembers the choice', () => {
    mount()
    fireEvent.click(screen.getByRole('button',{name:'Switch to dark mode'}))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('portfolio-theme')).toBe('dark')
  })
  it('opens the menu and closes it after selecting a section', () => {
    mount()
    const button=screen.getByRole('button',{name:'Open navigation'})
    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded','true')
    fireEvent.click(within(screen.getByRole('navigation',{name:'Mobile navigation'})).getByText('Projects'))
    expect(screen.getByRole('button',{name:'Open navigation'})).toHaveAttribute('aria-expanded','false')
  })
})
