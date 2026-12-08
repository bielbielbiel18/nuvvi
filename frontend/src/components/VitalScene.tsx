import { useId } from "react";
import { BatteryFull, CheckCheck, Droplet, Signal } from "lucide-react";

// Each curved vein meets the same central spine. The artwork scales without a bitmap.
export function BotanicalLeaf({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 240 180"
      fill="none"
    >
      <defs>
        <linearGradient id={id} x1="20%" y1="95%" x2="80%" y2="5%">
          <stop stopColor="#163c26" />
          <stop offset=".36" stopColor="#819d39" />
          <stop offset=".51" stopColor="#d6f08a" />
          <stop offset=".57" stopColor="#528542" />
          <stop offset="1" stopColor="#c5f36b" />
        </linearGradient>
        <clipPath id={id + "clip"}>
          <path d="M12 161Q16 30 134 29Q197 28 228 10Q212 131 113 149Q52 155 12 161Z" />
        </clipPath>
      </defs>
      <path
        d="M12 161Q16 30 134 29Q197 28 228 10Q212 131 113 149Q52 155 12 161Z"
        fill={"url(#" + id + ")"}
      />
      <g
        clipPath={"url(#" + id + "clip)"}
        stroke="#e5fcb3"
        strokeWidth=".85"
        opacity=".65"
      >
        {Array.from({ length: 42 }, (_, i) => (
          <path
            key={i}
            d={`M${-52 + i * 6} -12 Q${-60 + i * 6} ${115 - i * 1.2} ${-12 + i * 6} ${175 - i * 3.8} Q${48 + i * 6} ${167 - i * 3.4} ${86 + i * 6} 172`}
          />
        ))}
      </g>
      <path
        d="M5 169Q54 117 118 90T226 14"
        stroke="#efffb7"
        strokeWidth="2"
        opacity=".85"
      />
    </svg>
  );
}

export function VitalScene() {
  return (
    <div
      className="vital-scene"
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          !matchMedia(
            "(hover:hover) and (prefers-reduced-motion:no-preference)",
          ).matches
        )
          return;
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--tilt",
          ((e.clientX - box.left) / box.width) * 6 - 3 + "deg",
        );
      }}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty("--tilt")}
    >
      <span className="scene-orbit orbit-one" />
      <span className="scene-orbit orbit-two" />
      <BotanicalLeaf className="scene-leaf leaf-back" />
      <BotanicalLeaf className="scene-leaf leaf-front" />
      <div className="vital-phone">
        <div className="phone-status" aria-hidden="true">
          09:41 <i />
          <span>
            <Signal size={12} />
            <BatteryFull size={15} />
          </span>
        </div>
        <div className="phone-brand">
          <img src="/brand/logo-light.png" alt="Nuvvi" />
          <span>Demonstração</span>
        </div>
        <div className="phone-body">
          <div className="phone-day">Hoje</div>
          <p className="phone-sent">
            Quero lembrar da água durante o trabalho. <CheckCheck size={13} />
          </p>
          <p className="phone-received">
            Vamos começar por algo simples? Deixe a garrafa perto do que você
            usa todos os dias.
          </p>
          <div className="phone-water">
            <Droplet size={27} />
            <div>
              <small>Meu foco de hoje</small>
              <strong>Hidratação</strong>
            </div>
            <span aria-hidden="true">↗</span>
          </div>
        </div>
        <div className="phone-home" />
      </div>
      <div className="scene-droplet" aria-hidden="true" />
      <div className="scene-seed" aria-hidden="true" />
    </div>
  );
}
