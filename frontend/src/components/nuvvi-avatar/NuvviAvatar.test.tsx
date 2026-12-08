import { StrictMode } from "react";
import { render, waitFor } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { NuvviAvatar } from "./NuvviAvatar";
const instance = vi.hoisted(() => ({ update: vi.fn(), destroy: vi.fn() }));
const mount = vi.hoisted(() => vi.fn(() => instance));
vi.mock("open-bot-avatar/dom", () => ({ mountAvatar: mount }));
it("updates the visible instance and releases it on unmount under StrictMode", async () => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(
        private callback: (entries: { isIntersecting: boolean }[]) => void,
      ) {}
      observe() {
        this.callback([{ isIntersecting: true }]);
      }
      disconnect() {}
    },
  );
  try {
    const view = render(
      <StrictMode>
        <NuvviAvatar state="waiting" />
      </StrictMode>,
    );
    await waitFor(() => expect(mount).toHaveBeenCalledTimes(1));
    view.rerender(
      <StrictMode>
        <NuvviAvatar state="done" mood="happy" />
      </StrictMode>,
    );
    expect(instance.update).toHaveBeenLastCalledWith(
      expect.objectContaining({ state: "done", mood: "happy" }),
    );
    view.unmount();
    expect(instance.destroy).toHaveBeenCalledOnce();
  } finally {
    vi.unstubAllGlobals();
  }
});
