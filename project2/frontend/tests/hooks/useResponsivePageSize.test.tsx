import { describe, it, expect, vi, afterEach } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useResponsivePageSize } from '../../src/hooks/useResponsivePageSize'

const flags = { desktop: true, tablet: false }
vi.mock('../../hooks/useMediaQuery', () => ({
  useMediaQuery: (q: string) => {
    if (q.includes('1200')) return flags.desktop
    if (q.includes('768')) return flags.tablet
    return false
  },
}))

describe('useResponsivePageSize', () => {
  afterEach(() => {
    vi.resetModules()
  })

  it('returns 20 when desktop, 15 when tablet, else 10', async () => {
    const { result, rerender } = renderHook(() => useResponsivePageSize())
    expect(result.current).toBe(20)

    // Switch mock to tablet
    flags.desktop = false
    flags.tablet = true
    rerender()
    expect(result.current).toBe(15)

    // Switch mock to mobile
    flags.desktop = false
    flags.tablet = false
    rerender()
    expect(result.current).toBe(10)
  })
})
