import { useState, useEffect } from "react";
import profile from "../data/profile";

import { ITEMS } from "../../js/menu";

const CLIP_POLY = (w, h) => `polygon(0px 0px, ${w}px ${h * 0.5}px, 0px ${h}px)`;

export default function P3Menu({ onNavigate, onPrefetch }) {
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const activate = (idx) => {
    if (active === idx) return;
    setActive(idx);
    onPrefetch?.(ITEMS[idx]?.page);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target.closest(".p3m-dock, .voltar") && e.key === "Enter") return;
      if (e.key === "ArrowUp") activate((active + ITEMS.length - 1) % ITEMS.length);
      if (e.key === "ArrowDown") activate((active + 1) % ITEMS.length);
      if (e.key === "Enter") {
        e.preventDefault();
        if (!e.repeat) onNavigate(ITEMS[active].page);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, onNavigate]);

  return (
    <div className="p3-overlay">
      <h1 className="p3-name-tag">
        <span>{profile.menuTag.line1}</span>
        <span>{profile.menuTag.line2}</span>
      </h1>

      <nav className="p3-menu" aria-label="Seções do portfólio">
        {ITEMS.map((item, i) => {
          const isActive = active === i;
          const dist = Math.abs(i - active);
          const opacity = isActive ? 1 : Math.max(0.5, 1 - dist * 0.2);
          const estW = item.label.length * item.fontSize * 0.6 + 80;
          const estH = item.fontSize * 0.94;
          const clip = CLIP_POLY(estW, estH);

          return (
            <button
              key={item.page}
              type="button"
              data-secao={item.page}
              className={`p3-row${isActive ? " active" : ""}`}
              style={{
                marginRight: item.offsetX,
                marginTop: item.offsetY,
              }}
              onClick={() => onNavigate(item.page)}
              onPointerMove={() => activate(i)}
              onFocus={() => activate(i)}
              aria-current={isActive ? "page" : undefined}
            >
              <div
                className="p3-skew-wrap"
                style={{ transform: `skewX(${item.skew}deg) skewY(${item.skewY}deg) scaleX(${item.width || 1})` }}
              >
                <div
                  className="p3-shadow-tri"
                  style={{ width: estW, height: estH, clipPath: clip }}
                  aria-hidden="true"
                />
                <div
                  className="p3-highlight"
                  style={{
                    width: estW,
                    height: estH,
                    clipPath: clip,
                    transform: `translateY(-50%) scaleX(${isActive ? 1 : 0})`,
                  }}
                  aria-hidden="true"
                />
                <div className="p3-label-wrap" style={{ opacity }}>
                  <span className="p3-label-base p3-label-dark" style={{ fontSize: item.fontSize }}>
                    {item.label}
                  </span>
                  <span
                    className="p3-label-base p3-label-bright"
                    style={{ fontSize: item.fontSize, clipPath: clip }}
                    aria-hidden="true"
                  >
                    {item.label}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </nav>

      <div className="p3-hint">
        {isMobile ? (
          <div className="p3-hint-row"><span>Toque para abrir</span></div>
        ) : (
          <>
            <div className="p3-hint-row"><span className="p3-hint-key">↑↓</span><span>Navegar</span></div>
            <div className="p3-hint-row"><span className="p3-hint-key">↵</span><span>Confirmar</span></div>
          </>
        )}
      </div>
    </div>
  );
}
