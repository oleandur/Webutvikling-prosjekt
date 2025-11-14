import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ActivitiesSection from '../../../src/components/common/ActivitiesSection'

// 🔧 hjelpefunksjon for å lage testdata
const makeActivities = (n: number, withImagesAt: number[] = []) =>
  Array.from({ length: n }).map((_, i) => ({
    key: `a-${i}`,
    label: `Aktivitet ${i + 1}`,
    imageUrl: withImagesAt.includes(i)
      ? `https://example.com/img-${i}.jpg`
      : undefined,
  }))

describe('ActivitiesSection', () => {
  it('renderer en knapp per aktivitet med riktig label', () => {
    const activities = makeActivities(3)
    render(<ActivitiesSection activities={activities} />)

    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(3)

    activities.forEach((a) => {
      expect(screen.getByRole('button', { name: a.label })).toBeInTheDocument()
    })
  })

  it('bruker gitt imageUrl når den finnes', () => {
    const activities = makeActivities(3, [1]) // bare index 1 har bilde
    render(<ActivitiesSection activities={activities} />)

    const buttons = screen.getAllByRole('button')
    const btnWithImg = buttons[1]
    const img = within(btnWithImg).getByRole('presentation', {hidden: true}) as HTMLImageElement
    expect(img.src).toBe('https://example.com/img-1.jpg')
  })

  it('kaller onSelect med riktig key ved klikk', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const activities = makeActivities(3)
    render(<ActivitiesSection activities={activities} onSelect={onSelect} />)

    const secondButton = screen.getByRole('button', { name: 'Aktivitet 2' })
    await user.click(secondButton)

    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSelect).toHaveBeenCalledWith('a-1')
  })

  it('krasjer ikke når onSelect ikke er gitt', async () => {
    const user = userEvent.setup()
    const activities = makeActivities(1)
    render(<ActivitiesSection activities={activities} />)

    const button = screen.getByRole('button', { name: 'Aktivitet 1' })
    await user.click(button)
    // ingen feil skal kastes
  })

  it('håndterer tom liste uten å rendre knapper', () => {
    render(<ActivitiesSection activities={[]} />)
    expect(screen.queryByRole('button')).toBeNull()
  })

})
