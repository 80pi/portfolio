import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
afterEach(cleanup)
// Layout/scrolling is exercised in Chromium rather than jsdom.
Object.defineProperty(window, 'scrollTo', { value: () => undefined, writable: true })
