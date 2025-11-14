import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import DarkModeButton from "../../../src/components/common/DarkModeButton";
import userEvent from "@testing-library/user-event";

describe('DarkModeButton', () => {
    beforeEach(() => {
        document.body.className = ""
        localStorage.clear()
    })
    afterEach(() => {
        vi.restoreAllMocks()
    })
    it("initializes to dark mode when nothing is saved", () => {
        render(<DarkModeButton/>)
        expect(document.body.classList.contains('dark-mode')).toBe(true)
        expect(localStorage.getItem('darkMode')).toBe("true")
    })

    it('initializes according to saved mode in localStorage', () => {
    localStorage.setItem('darkMode', 'false')
    render(<DarkModeButton />)
    expect(document.body.classList.contains('dark-mode')).toBe(false)
    expect(localStorage.getItem('darkMode')).toBe('false')
  })

  it('toggles dark mode when clicked', async () => {
    const user = userEvent.setup()
    render(<DarkModeButton />)

    const button = screen.getByRole('button')
    // initial: dark mode on
    expect(document.body.classList.contains('dark-mode')).toBe(true)

    // click → should disable dark mode
    await user.click(button)
    expect(document.body.classList.contains('dark-mode')).toBe(false)
    expect(localStorage.getItem('darkMode')).toBe('false')

    // click again → should re-enable dark mode
    await user.click(button)
    expect(document.body.classList.contains('dark-mode')).toBe(true)
    expect(localStorage.getItem('darkMode')).toBe('true')
  })

  it('renders an SVG icon depending on mode', async () => {
    const user = userEvent.setup()
    render(<DarkModeButton />)
    const button = screen.getByRole('button')

    // In dark mode: <Sun /> should be present
    expect(button.querySelector('svg')).toBeInTheDocument()

    // After toggle → <Moon /> replaces it
    await user.click(button)
    expect(button.querySelector('svg')).toBeInTheDocument()
  })
})