import { renderHook, act } from "@testing-library/react";
import { useMediaQuery } from "../../src/hooks/common/useMediaQuery";
import { expect, describe, beforeEach, afterEach, it, vi, Mock } from "vitest";

type MediaQueryListener = (event: { matches: boolean }) => void;
type MediaQueryListenersMap = Record<string, MediaQueryListener[]>;

describe("useMediaQuery", () => {
    let mockMatchMedia: Mock;
    let listeners: MediaQueryListenersMap;

    beforeEach(() => {
        listeners = {};

        mockMatchMedia = vi.fn().mockImplementation((query: string) => {
            const mql = {
                media: query,
                matches: false,
                addEventListener: vi.fn((event: string, cb: MediaQueryListener) => {
                    listeners[event] = listeners[event] || [];
                    listeners[event].push(cb);
                }),
                removeEventListener: vi.fn((event: string, cb: MediaQueryListener) => {
                    listeners[event] = (listeners[event] || []).filter((f) => f !== cb);
                }),
            };
            return mql;
        });

        Object.defineProperty(window, "matchMedia", {
            writable: true,
            value: mockMatchMedia,
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("returnerer initial matches-verdi fra matchMedia", () => {
        const mql = {
            matches: true,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        };
        mockMatchMedia.mockImplementation(() => mql);

        const { result } = renderHook(() => useMediaQuery("(min-width: 600px)"));

        expect(result.current).toBe(true)
    });

    it("oppdaterer verdien når media query endres", () => {
        const mql = {
            matches: false,
            addEventListener: vi.fn((event, cb) => {
                listeners[event] = [cb];
            }),
            removeEventListener: vi.fn(),
        };
        mockMatchMedia.mockReturnValue(mql);

        const { result } = renderHook(() => useMediaQuery("(min-width: 800px)"));

        expect(result.current).toBe(false);

        act(() => {
            listeners["change"][0]({ matches: true });
        });

        expect(result.current).toBe(true);
    });

    it("rydder opp event listeners ved unmount", () => {
        const removeEventListener = vi.fn();
        const mql = {
            matches: false,
            addEventListener: vi.fn(),
            removeEventListener,
        };
        mockMatchMedia.mockReturnValue(mql);

        const { unmount } = renderHook(() => useMediaQuery("(max-width: 500px)"));
        unmount();

        expect(removeEventListener).toHaveBeenCalled();
    });

    it("fungerer også med gamle addListener/removeListener API", () => {
        const addListener = vi.fn((cb) => {
            listeners["change"] = [cb];
        });
        const removeListener = vi.fn();
        const mql = { matches: false, addListener, removeListener };
        mockMatchMedia.mockReturnValue(mql);

        const { result } = renderHook(() => useMediaQuery("(orientation: portrait)"));
        expect(result.current).toBe(false);

        act(() => {
            listeners["change"][0]({ matches: true });
        });

        expect(result.current).toBe(true);
    });
});
