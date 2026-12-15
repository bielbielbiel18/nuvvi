import { useEffect, useRef } from "react";
import {
  mountAvatar,
  type AvatarOptions,
  type MountedAvatar,
} from "open-bot-avatar/dom";
import geometry from "./nuvvi-mushroom.json";

export const palette = [
  "#19B87A",
  "#123D32",
  "#C5F36B",
  "#F7FAF5",
  "#142420",
  "#FF9B54",
] as const;
export type Finish = "flat" | "glass" | "fluffy";
type Props = Pick<
  AvatarOptions,
  | "state"
  | "mood"
  | "lookAt"
  | "followPointer"
  | "depth"
  | "still"
  | "reducedMotion"
  | "color"
  | "eyeColor"
  | "label"
> & { size?: number; material?: Finish; className?: string };
const definition = { ...geometry, version: 1 as const };
let accelerated: boolean | undefined;
function supportsMaterial() {
  if (accelerated !== undefined) return accelerated;
  const gl = document
    .createElement("canvas")
    .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  const info = gl?.getExtension("WEBGL_debug_renderer_info");
  accelerated =
    !!gl &&
    !/swiftshader|software|llvmpipe|basic render/i.test(
      info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : "",
    );
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return accelerated;
}
export function NuvviAvatar({
  size = 84,
  material = "flat",
  className = "",
  label = "Nuvvi",
  color = palette[0],
  eyeColor = palette[1],
  ...motion
}: Props) {
  const host = useRef<HTMLSpanElement>(null);
  const instance = useRef<MountedAvatar | null>(null);
  const options = useRef<AvatarOptions>({ definition });
  useEffect(() => {
    options.current = { definition, color, eyeColor, label, ...motion };
    instance.current?.update(options.current);
  });
  useEffect(() => {
    const el = host.current!;
    let generation = 0;
    function clear() {
      generation++;
      instance.current?.destroy();
      instance.current = null;
      el.style.backgroundImage = "url(/the-icon/mascote-bicolor.svg)";
    }
    async function show() {
      clear();
      const token = generation;
      try {
        await Promise.resolve();
        if (token !== generation) return;
        const useFinish =
          material !== "flat" &&
          ((import.meta.env.DEV && location.pathname === "/dev/mascot") ||
            supportsMaterial());
        const finish =
          useFinish && material === "glass"
            ? (await import("open-bot-avatar/materials/glass")).glass
            : useFinish && material === "fluffy"
              ? (await import("open-bot-avatar/materials/fluffy")).fluffy
              : "flat";
        if (token !== generation) return;
        instance.current = mountAvatar(el, {
          ...options.current,
          material: finish,
          renderer: "canvas",
          still: options.current.still || (material !== "flat" && !useFinish),
        });
        el.style.backgroundImage = "none";
      } catch {
        if (token === generation) clear();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void show();
      else clear();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      clear();
    };
  }, [material]);
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={!label}
      className={className}
      style={{
        display: "inline-block",
        width: size,
        height: size,
        maxWidth: "100%",
        flexShrink: 0,
        verticalAlign: "middle",
        background: "url(/the-icon/mascote-bicolor.svg) center/contain no-repeat",
      }}
      ref={host}
    />
  );
}

