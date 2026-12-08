import { useState } from "react";
import type { AvatarState } from "open-bot-avatar";
import {
  NuvviAvatar,
  palette,
  type Finish,
} from "../components/nuvvi-avatar/NuvviAvatar";
export default function Mascot() {
  const [material, setMaterial] = useState<Finish>("flat"),
    [state, setState] = useState<AvatarState>("idle"),
    [happy, mood] = useState(false),
    [follow, pointer] = useState(false),
    [still, freeze] = useState(false),
    [reduce, motion] = useState(false),
    [dark, theme] = useState(false),
    [size, scale] = useState(180),
    [depth, volume] = useState(6),
    [color, paint] = useState<string>(palette[0]);
  return (
    <section className="shell legal">
      <h1>Estúdio do mascote</h1>
      <div
        data-preview
        style={{
          background: dark ? palette[1] : palette[3],
          display: "grid",
          placeItems: "center",
          height: 300,
        }}
      >
        <NuvviAvatar
          {...{ size, color, depth, state, material, still }}
          mood={happy ? "happy" : "neutral"}
          reducedMotion={reduce || "system"}
          followPointer={follow}
        />
      </div>
      <label>
        Material{" "}
        <select
          value={material}
          onChange={(e) => setMaterial(e.target.value as Finish)}
        >
          {["flat", "glass", "fluffy"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label>
        Estado{" "}
        <select
          value={state}
          onChange={(e) => setState(e.target.value as AvatarState)}
        >
          {["idle", "thinking", "working", "waiting", "blocked", "done"].map(
            (x) => (
              <option key={x}>{x}</option>
            ),
          )}
        </select>
      </label>
      <label>
        Cor{" "}
        <select value={color} onChange={(e) => paint(e.target.value)}>
          {palette.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label>
        Tamanho{" "}
        <input
          type="range"
          min="32"
          max="280"
          value={size}
          onChange={(e) => scale(+e.target.value)}
        />
      </label>
      <label>
        Profundidade{" "}
        <input
          type="range"
          min="0"
          max="14"
          value={depth}
          onChange={(e) => volume(+e.target.value)}
        />
      </label>
      {(
        [
          ["Feliz", happy, mood],
          ["Seguir cursor", follow, pointer],
          ["Estático", still, freeze],
          ["Reduzir movimento", reduce, motion],
          ["Fundo escuro", dark, theme],
        ] as const
      ).map(([label, value, change]) => (
        <label key={label}>
          <input
            type="checkbox"
            checked={value}
            onChange={(e) => change(e.target.checked)}
          />{" "}
          {label}
        </label>
      ))}
    </section>
  );
}
